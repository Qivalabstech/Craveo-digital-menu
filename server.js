// Craveo Digital Menu — server
// Run: npm install && npm start   (default port 3000, change with PORT env var)
// Works on a VPS (saves to data/*.json) and on Vercel (saves to Upstash Redis).

const express = require("express");
const path = require("path");
const crypto = require("crypto");
const QRCode = require("qrcode");

const store = require("./store");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");
const DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || "craveo@2026";
const TOKEN_DAYS = 7;

// ---------- password / tokens ----------
function hashPassword(pw, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(pw, salt, 64).toString("hex");
  return { salt, hash };
}
// read fresh each time: on Vercel several copies of the server run at once
async function getAuth() {
  let auth = await store.get("auth");
  if (!auth) {
    const fresh = { ...hashPassword(DEFAULT_PASSWORD), secret: crypto.randomBytes(32).toString("hex") };
    if (store.writable) {
      await store.setIfMissing("auth", fresh);
      auth = await store.get("auth");
      console.log("Admin password set to the default. Log in at /admin and change it.");
    } else {
      // no database yet: allow login with the default password, sessions last until redeploy
      auth = getAuth.temp || (getAuth.temp = fresh);
    }
  }
  return auth;
}
function checkPassword(auth, pw) {
  const { hash } = hashPassword(String(pw || ""), auth.salt);
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(auth.hash, "hex"));
}
function makeToken(auth) {
  const exp = Date.now() + TOKEN_DAYS * 864e5;
  const payload = `admin.${exp}`;
  const sig = crypto.createHmac("sha256", auth.secret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}
function verifyToken(auth, token) {
  const parts = String(token || "").split(".");
  if (parts.length !== 3) return false;
  const [who, exp, sig] = parts;
  const good = crypto.createHmac("sha256", auth.secret).update(`${who}.${exp}`).digest("hex");
  if (sig.length !== good.length) return false;
  return crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(good)) && Number(exp) > Date.now();
}
async function requireAdmin(req, res, next) {
  try {
    const token = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
    if (!verifyToken(await getAuth(), token)) return res.status(401).json({ error: "Please log in again." });
    next();
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
function requireWritable(req, res, next) {
  if (store.writable) return next();
  res.status(503).json({
    error: "Saving is not set up yet. In Vercel, connect an Upstash Redis database to this project (Storage tab) and redeploy.",
  });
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
const TYPES = ["veg", "nonveg", "egg", "both", "drink", "alcohol"];
const SECTIONS = ["food", "bar"];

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
    barSeeded: true,
    beveragesAdded: true,
    categories: input.categories.slice(0, 150).map((c) => {
      const name = str(c.name, 80);
      if (!name) throw new Error("Every category needs a name.");
      return {
        id: uid(str(c.id, 120)),
        name,
        section: SECTIONS.includes(c.section) ? c.section : "food",
        items: (Array.isArray(c.items) ? c.items : []).slice(0, 300).map((it) => {
          const iname = str(it.name, 120);
          if (!iname) throw new Error(`An item in "${name}" has no name.`);
          const prices = (Array.isArray(it.prices) ? it.prices : []).slice(0, 4).map((p) => {
            const amount = Number(p.amount);
            if (!Number.isFinite(amount) || amount < 0 || amount > 1e6)
              throw new Error(`"${iname}" has an invalid price.`);
            return { label: str(p.label, 30), amount: Math.round(amount * 100) / 100 };
          });
          const priceText = str(it.priceText, 20);
          if (!prices.length && !priceText) throw new Error(`"${iname}" needs a price (or a price text such as MRP).`);
          const out = {
            id: uid(str(it.id, 160)),
            name: iname,
            description: str(it.description, 400),
            type: TYPES.includes(it.type) ? it.type : "veg",
            available: it.available !== false,
            prices,
          };
          if (priceText) out.priceText = priceText;
          return out;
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
    barNote: str(s.barNote, 240),
    aboutText: str(s.aboutText, 520),
    address: str(s.address, 120),
    hours: str(s.hours, 80),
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

// One-time upgrade for menus saved before the bar menu existed: mark the existing
// categories as food and add the bar menu from seed.js. Owner's food edits are kept.
const SEED = require("./seed");
let upgrading = null;
async function upgradeMenu(menu, settings) {
  // "beveragesAdded" is the marker: an earlier deploy could set barSeeded without adding any drinks
  if (!menu || menu.beveragesAdded) return { menu, settings };
  const bar = SEED.menu.categories.filter((c) => c.section === "bar");
  const hasBar = (menu.categories || []).some((c) => c.section === "bar");
  if (!bar.length && !hasBar) return { menu, settings };      // seed.js without drinks: try again after it's updated
  const next = {
    ...menu,
    barSeeded: true,
    beveragesAdded: true,
    categories: [...menu.categories.map((c) => ({ ...c, section: c.section || "food" })),
                 ...bar.filter((b) => !menu.categories.some((c) => c.id === b.id))],
  };
  const nextSettings = { ...SEED.settings, ...settings };
  for (const k of ["barNote", "address", "hours"]) if (!settings[k]) nextSettings[k] = SEED.settings[k];
  if (store.writable) {
    upgrading = upgrading || (async () => {
      await store.backup("menu", menu);
      await store.set("menu", next);
      await store.set("settings", nextSettings);
    })().finally(() => (upgrading = null));
    await upgrading;
  }
  return { menu: next, settings: nextSettings };
}

// public data
app.get("/api/menu", async (req, res) => {
  try {
    res.set("Cache-Control", "no-store");
    const [m0, s0] = await Promise.all([store.get("menu"), store.get("settings")]);
    const { menu, settings } = await upgradeMenu(m0, s0);
    res.json({ menu, settings, canSave: store.writable });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// admin
app.post("/api/login", async (req, res) => {
  try {
    if (rateLimited(req.ip)) return res.status(429).json({ error: "Too many attempts. Try again in 15 minutes." });
    const auth = await getAuth();
    if (!checkPassword(auth, req.body && req.body.password)) return res.status(401).json({ error: "Wrong password." });
    attempts.delete(req.ip);
    res.json({ token: makeToken(auth) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.put("/api/menu", requireAdmin, requireWritable, async (req, res) => {
  try {
    const menu = cleanMenu(req.body);
    await store.backup("menu", await store.get("menu"));
    await store.set("menu", menu);
    res.json({ ok: true, menu });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.put("/api/settings", requireAdmin, requireWritable, async (req, res) => {
  try {
    const settings = cleanSettings(req.body || {});
    await store.backup("settings", await store.get("settings"));
    await store.set("settings", settings);
    res.json({ ok: true, settings });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.post("/api/password", requireAdmin, requireWritable, async (req, res) => {
  try {
    const { current, next: newPw } = req.body || {};
    if (!checkPassword(await getAuth(), current)) return res.status(400).json({ error: "Current password is wrong." });
    if (!newPw || String(newPw).length < 6) return res.status(400).json({ error: "New password must be at least 6 characters." });
    // new secret logs out every other session
    const auth = { ...hashPassword(String(newPw)), secret: crypto.randomBytes(32).toString("hex") };
    await store.set("auth", auth);
    res.json({ ok: true, token: makeToken(auth) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// QR code for a table: /api/qr/5.png  (optional ?size=600)
async function baseUrl(req) {
  const s = await store.get("settings");
  return s.siteUrl || `${req.protocol}://${req.get("host")}`;
}
app.get("/api/qr/:file", async (req, res) => {
  const m = /^(\d+)\.(png|svg)$/.exec(req.params.file);
  if (!m) return res.status(400).send("Use /api/qr/<table>.png or .svg");
  const table = parseInt(m[1], 10);
  const ext = m[2];
  if (!(table >= 1 && table <= 500)) return res.status(400).send("Bad table number");
  const url = `${await baseUrl(req)}/t/${table}`;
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
app.get("/api/qr-url/:table", async (req, res) => {
  res.json({ url: `${await baseUrl(req)}/t/${parseInt(req.params.table, 10)}` });
});

// pages
app.get("/t/:table", (req, res) => res.sendFile(path.join(PUBLIC_DIR, "index.html")));
app.get("/admin", (req, res) => res.sendFile(path.join(PUBLIC_DIR, "admin.html")));
app.use(express.static(PUBLIC_DIR, { maxAge: "1h", index: "index.html" }));

// Vercel imports the app; everywhere else we start a server
if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log(`Craveo menu running on http://localhost:${PORT} (storage: ${store.kind})`));
}
module.exports = app;
