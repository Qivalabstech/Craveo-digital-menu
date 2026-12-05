// Storage: Upstash Redis when its env vars are set (needed on Vercel),
// otherwise JSON files in the data/ folder (VPS / local).

const fs = require("fs");
const path = require("path");

const SEEDS = {
  menu: require("./data/menu.json"),
  settings: require("./data/settings.json"),
};

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const PREFIX = process.env.STORE_PREFIX || "craveo:";

// ---------- Upstash Redis (REST API, no extra package) ----------
async function redis(cmd) {
  const r = await fetch(REDIS_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error("Database error: " + (j.error || r.status));
  return j.result;
}
const redisStore = {
  kind: "redis",
  async get(key) {
    const v = await redis(["GET", PREFIX + key]);
    if (v != null) return JSON.parse(v);
    return SEEDS[key] ? structuredClone(SEEDS[key]) : null;
  },
  async set(key, value) {
    await redis(["SET", PREFIX + key, JSON.stringify(value)]);
  },
  // only creates the key if it does not exist yet; returns true if it was created
  async setIfMissing(key, value) {
    return (await redis(["SET", PREFIX + key, JSON.stringify(value), "NX"])) === "OK";
  },
  async backup(key, value) {
    const list = PREFIX + "backups:" + key;
    await redis(["LPUSH", list, JSON.stringify({ at: new Date().toISOString(), value })]);
    await redis(["LTRIM", list, "0", "29"]);
  },
};

// ---------- JSON files ----------
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const file = (key) => path.join(DATA_DIR, key + ".json");
const fileStore = {
  kind: "files",
  async get(key) {
    if (fs.existsSync(file(key))) return JSON.parse(fs.readFileSync(file(key), "utf8"));
    return SEEDS[key] ? structuredClone(SEEDS[key]) : null;
  },
  async set(key, value) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = file(key) + ".tmp";
    fs.writeFileSync(tmp, JSON.stringify(value, null, 2));
    fs.renameSync(tmp, file(key)); // atomic replace
  },
  async setIfMissing(key, value) {
    if (fs.existsSync(file(key))) return false;
    await this.set(key, value);
    return true;
  },
  async backup(key, value) {
    const dir = path.join(DATA_DIR, "backups");
    fs.mkdirSync(dir, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    fs.writeFileSync(path.join(dir, `${key}-${stamp}.json`), JSON.stringify(value, null, 2));
    const old = fs.readdirSync(dir).filter((f) => f.startsWith(key + "-")).sort();
    while (old.length > 30) fs.unlinkSync(path.join(dir, old.shift()));
  },
};

const store = REDIS_URL && REDIS_TOKEN ? redisStore : fileStore;

// On Vercel the file system is read-only, so saving needs the database.
store.writable = store.kind === "redis" || !process.env.VERCEL;

module.exports = store;
