import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export function createFileStore(storePath = "./sessions/azazel_store.json") {
  const chats = new Map();
  const contacts = new Map();
  const messages = new Map();

  const bind = (ev) => {
    if (!ev) return;

    ev.on("chats.upsert", (list) => {
      for (const chat of list || []) {
        if (!chat?.id) continue;
        chats.set(chat.id, { ...(chats.get(chat.id) || {}), ...chat });
      }
    });

    ev.on("contacts.upsert", (list) => {
      for (const contact of list || []) {
        if (!contact?.id) continue;
        contacts.set(contact.id, { ...(contacts.get(contact.id) || {}), ...contact });
      }
    });

    ev.on("messages.upsert", ({ messages: incoming }) => {
      for (const msg of incoming || []) {
        const jid = msg?.key?.remoteJid;
        const id = msg?.key?.id;
        if (!jid || !id) continue;
        const bucket = messages.get(jid) || [];
        const existingIdx = bucket.findIndex((m) => m?.key?.id === id);
        if (existingIdx >= 0) bucket[existingIdx] = msg;
        else bucket.push(msg);
        messages.set(jid, bucket.slice(-300));
      }
    });
  };

  const saveToFile = (targetPath = storePath) => {
    mkdirSync(dirname(targetPath), { recursive: true });
    writeFileSync(
      targetPath,
      JSON.stringify(
        {
          chats: Object.fromEntries(chats),
          contacts: Object.fromEntries(contacts),
          messages: Object.fromEntries(messages)
        },
        null,
        2
      ),
      "utf8"
    );
  };

  const loadFromFile = (targetPath = storePath) => {
    if (!existsSync(targetPath)) return false;
    const raw = JSON.parse(readFileSync(targetPath, "utf8"));
    chats.clear();
    contacts.clear();
    messages.clear();
    for (const [k, v] of Object.entries(raw.chats || {})) chats.set(k, v);
    for (const [k, v] of Object.entries(raw.contacts || {})) contacts.set(k, v);
    for (const [k, v] of Object.entries(raw.messages || {})) messages.set(k, v);
    return true;
  };

  return { chats, contacts, messages, bind, saveToFile, loadFromFile };
}
