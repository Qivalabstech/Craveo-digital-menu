// Craveo Digital Menu — server
// Run: npm install && npm start   (default port 3000, change with PORT env var)

const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const QRCode = require("qrcode");

const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
const PUBLIC_DIR = path.join(__dirname, "public");
const MENU_FILE = path.join(DATA_DIR, "menu.json");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");
const AUTH_FILE = path.join(DATA_DIR, "auth.json");
const BACKUP_DIR = path.join(DATA_DIR, "backups");
const DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || "craveo@2026";
const TOKEN_DAYS = 7;

// ---------- storage helpers ----------
function readJSON(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}
function writeJSON(file, data) {
  const tmp = file + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, file); // atomic replace
}
function backup(file, label) {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  fs.copyFileSync(file, path.join(BACKUP_DIR, `${label}-${stamp}.json`));
  const old = fs.readdirSync(BACKUP_DIR).filter((f) => f.startsWith(label + "-")).sort();
  while (old.length > 30) fs.unlinkSync(path.join(BACKUP_DIR, old.shift()));
}

// ---------- password / tokens ----------
function hashPassword(pw, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(pw, salt, 64).toString("hex");
  return { salt, hash };
}
function loadAuth() {
  if (!fs.existsSync(AUTH_FILE)) {
    const auth = { ...hashPassword(DEFAULT_PASSWORD), secret: crypto.randomBytes(32).toString("hex") };
    writeJSON(AUTH_FILE, auth);
    console.log(`Admin password set to the default. Log in at /admin and change it.`);
  }
  return readJSON(AUTH_FILE);
}
let auth = loadAuth();

function checkPassword(pw) {
  const { hash } = hashPassword(String(pw || ""), auth.salt);
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(auth.hash, "hex"));
}
function makeToken() {
  const exp = Date.now() + TOKEN_DAYS * 864e5;
  const payload = `admin.${exp}`;
  const sig = crypto.createHmac("sha256", auth.secret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}
function verifyToken(token) {
  const parts = String(token || "").split(".");
  if (parts.length !== 3) return false;
  const [who, exp, sig] = parts;
  const good = crypto.createHmac("sha256", auth.secret).update(`${who}.${exp}`).digest("hex");
  if (sig.length !== good.length) return false;
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good)) && Number(exp) > Date.now();
}
function requireAdmin(req, res, next) {
  const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  if (!verifyToken(token)) return res.status(401).json({ error: "Please log in again." });
  next();
}

// simple login rate limit: 10 attempts / 15 min per IP
const attempts = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const list = (attempts.get(ip) || []).filter((t) => now - t < 15 * 60e3);
  list.push(now);
  attempts.set(ip, list);
  return list.length > 10;
}

// ---------- validation ----------
const str = (v, max) => String(v ?? "").trim().slice(0, max);
const TYPES = ["veg", "nonveg", "egg", "both"];

function cleanMenu(input) {
  if (!input || !Array.isArray(input.categories)) throw new Error("Menu must have a categories list.");
  const seen = new Set();
  const uid = (base) => {
    let id = base || crypto.randomBytes(4).toString("hex");
    while (seen.has(id)) id = base + "-" + crypto.randomBytes(2).toString("hex");
    seen.add(id);
    return id;
  };
  return {
    currency: str(input.currency || "₹", 5),
    categories: input.categories.slice(0, 100).map((c) => {
      const name = str(c.name, 80);
      if (!name) throw new Error("Every category needs a name.");
      return {
        id: uid(str(c.id, 120)),
        name,
        items: (Array.isArray(c.items) ? c.items : []).slice(0, 300).map((it) => {
          const iname = str(it.name, 120);
          if (!iname) throw new Error(`An item in "${name}" has no name.`);
          const prices = (Array.isArray(it.prices) ? it.prices : []).slice(0, 4).map((p) => {
            const amount = Number(p.amount);
            if (!Number.isFinite(amount) || amount < 0 || amount > 1e6)
              throw new Error(`"${iname}" has an invalid price.`);
            return { label: str(p.label, 30), amount: Math.round(amount * 100) / 100 };
          });
          if (!prices.length) throw new Error(`"${iname}" needs at least one price.`);
          return {
            id: uid(str(it.id, 160)),
            name: iname,
            description: str(it.description, 400),
            type: TYPES.includes(it.type) ? it.type : "veg",
            available: it.available !== false,
            prices,
          };
        }),
      };
    }),
  };
}

function cleanSettings(s) {
  const url = (v) => {
    const u = str(v, 500);
    return u && !/^https:\/\//i.test(u) ? "https://" + u.replace(/^http:\/\//i, "") : u;
  };
  const digits = (v) => str(v, 20).replace(/[^\d]/g, "");
  const tables = Math.max(1, Math.min(200, parseInt(s.tables, 10) || 10));
  return {
    restaurantName: str(s.restaurantName, 60) || "Craveo",
    tagline: str(s.tagline, 80),
    instagram: url(s.instagram),
    googleReview: url(s.googleReview),
    whatsapp: digits(s.whatsapp),
    phone: str(s.phone, 20).replace(/[^\d+]/g, ""),
    tables,
    siteUrl: str(s.siteUrl, 200).replace(/\/+$/, ""),
    footerNote: str(s.footerNote, 200),
  };
}

// ---------- app ----------
const app = express();
app.disable("x-powered-by");
app.set("trust proxy", true);
app.use(express.json({ limit: "1mb" }));
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "same-origin");
  next();
});

// public data
app.get("/api/menu", (req, res) => {
  res.set("Cache-Control", "no-store");
  res.json({ menu: readJSON(MENU_FILE), settings: readJSON(SETTINGS_FILE) });
});

// admin
app.post("/api/login", (req, res) => {
  if (rateLimited(req.ip)) return res.status(429).json({ error: "Too many attempts. Try again in 15 minutes." });
  if (!checkPassword(req.body && req.body.password)) return res.status(401).json({ error: "Wrong password." });
  attempts.delete(req.ip);
  res.json({ token: makeToken() });
});

app.put("/api/menu", requireAdmin, (req, res) => {
  try {
    const menu = cleanMenu(req.body);
    backup(MENU_FILE, "menu");
    writeJSON(MENU_FILE, menu);
    res.json({ ok: true, menu });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.put("/api/settings", requireAdmin, (req, res) => {
  try {
    const settings = cleanSettings(req.body || {});
    backup(SETTINGS_FILE, "settings");
    writeJSON(SETTINGS_FILE, settings);
    res.json({ ok: true, settings });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.post("/api/password", requireAdmin, (req, res) => {
  const { current, next: newPw } = req.body || {};
  if (!checkPassword(current)) return res.status(400).json({ error: "Current password is wrong." });
  if (!newPw || String(newPw).length < 6) return res.status(400).json({ error: "New password must be at least 6 characters." });
  // new secret logs out every other session
  auth = { ...hashPassword(String(newPw)), secret: crypto.randomBytes(32).toString("hex") };
  writeJSON(AUTH_FILE, auth);
  res.json({ ok: true, token: makeToken() });
});

// QR code for a table: /api/qr/5.png  (optional ?size=600)
function baseUrl(req) {
  const s = readJSON(SETTINGS_FILE);
  return s.siteUrl || `${req.protocol}://${req.get("host")}`;
}
app.get("/api/qr/:file", async (req, res) => {
  const m = /^(\d+)\.(png|svg)$/.exec(req.params.file);
  if (!m) return res.status(400).send("Use /api/qr/<table>.png or .svg");
  const table = parseInt(m[1], 10);
  const ext = m[2];
  if (!(table >= 1 && table <= 500)) return res.status(400).send("Bad table number");
  const url = `${baseUrl(req)}/t/${table}`;
  const opts = { errorCorrectionLevel: "H", margin: 2, color: { dark: "#4A0E1E", light: "#FFFFFF" } };
  try {
    if (ext === "svg") {
      res.type("image/svg+xml").send(await QRCode.toString(url, { ...opts, type: "svg" }));
    } else {
      const width = Math.max(200, Math.min(2000, parseInt(req.query.size, 10) || 800));
      res.type("png").send(await QRCode.toBuffer(url, { ...opts, width }));
    }
  } catch (e) {
    res.status(500).send("QR error");
  }
});
app.get("/api/qr-url/:table", (req, res) => {
  res.json({ url: `${baseUrl(req)}/t/${parseInt(req.params.table, 10)}` });
});

// pages
app.get("/t/:table", (req, res) => res.sendFile(path.join(PUBLIC_DIR, "index.html")));
app.get("/admin", (req, res) => res.sendFile(path.join(PUBLIC_DIR, "admin.html")));
app.use(express.static(PUBLIC_DIR, { maxAge: "1h", index: "index.html" }));

app.listen(PORT, () => console.log(`Craveo menu running on http://localhost:${PORT}`));
