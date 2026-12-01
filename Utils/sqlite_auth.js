import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { initAuthCreds, BufferJSON, proto } from "@whiskeysockets/baileys";

export function useSqliteAuthState(dbPath = "./sessions/azazel_auth.sqlite") {
  mkdirSync(dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;
    CREATE TABLE IF NOT EXISTS creds (
      id TEXT PRIMARY KEY,
      payload TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS keys (
      type TEXT NOT NULL,
      key_id TEXT NOT NULL,
      payload TEXT NOT NULL,
      PRIMARY KEY (type, key_id)
    );
  `);

  const readCreds = () => {
    const row = db.prepare("SELECT payload FROM creds WHERE id = ?").get("creds");
    if (!row?.payload) return initAuthCreds();
    return JSON.parse(row.payload, BufferJSON.reviver);
  };

  const writeCreds = (creds) => {
    db.prepare(`
      INSERT INTO creds (id, payload) VALUES (?, ?)
      ON CONFLICT(id) DO UPDATE SET payload = excluded.payload
    `).run("creds", JSON.stringify(creds, BufferJSON.replacer));
  };

  let creds = readCreds();

  const keys = {
    get: async (type, ids) => {
      const out = {};
      const stmt = db.prepare("SELECT payload FROM keys WHERE type = ? AND key_id = ?");
      for (const id of ids || []) {
        const row = stmt.get(type, String(id));
        if (row?.payload) {
          let parsed = JSON.parse(row.payload, BufferJSON.reviver);
          if (type === "app-state-sync-key" && parsed) {
            parsed = proto.Message.AppStateSyncKeyData.fromObject(parsed);
          }
          out[id] = parsed;
        }
      }
      return out;
    },
    set: async (data) => {
      db.exec("BEGIN");
      try {
        const upsert = db.prepare(`
          INSERT INTO keys (type, key_id, payload) VALUES (?, ?, ?)
          ON CONFLICT(type, key_id) DO UPDATE SET payload = excluded.payload
        `);
        const remove = db.prepare("DELETE FROM keys WHERE type = ? AND key_id = ?");

        for (const [type, entries] of Object.entries(data || {})) {
          for (const [id, val] of Object.entries(entries || {})) {
            if (val) {
              upsert.run(type, String(id), JSON.stringify(val, BufferJSON.replacer));
            } else {
              remove.run(type, String(id));
            }
          }
        }
        db.exec("COMMIT");
      } catch (err) {
        db.exec("ROLLBACK");
        throw err;
      }
    }
  };

  return {
    state: { creds, keys },
    saveCreds: async () => writeCreds(creds),
    close: () => db.close()
  };
}
