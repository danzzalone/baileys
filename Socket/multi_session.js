export function createMultiSessionManager(createSocketFn) {
  const pool = new Map();

  const register = (id, sock) => {
    pool.set(String(id), sock);
    return sock;
  };

  const getOrCreate = async (id, opts = {}) => {
    const key = String(id);
    if (pool.has(key)) return pool.get(key);
    const sock = await createSocketFn(opts, key);
    return register(key, sock);
  };

  const get = (id) => pool.get(String(id));
  const remove = (id) => pool.delete(String(id));
  const list = () => Array.from(pool.keys());

  const sendViaSender = async (senderId, targetJid, content, opts = {}) => {
    const sock = pool.get(String(senderId));
    if (!sock) throw new Error(`[AZAZEL MultiSender] Sender not found: ${senderId}`);
    return sock.sendMessage(targetJid, content, opts);
  };

  const broadcastAll = async (targetJid, content, opts = {}) => {
    const out = [];
    for (const [id, sock] of pool.entries()) {
      const res = await sock.sendMessage(targetJid, content, opts);
      out.push({ senderId: id, result: res });
    }
    return out;
  };

  return { register, getOrCreate, get, remove, list, sendViaSender, broadcastAll };
}
