# Craveo Digital Menu

A QR-code menu for Craveo, in the burgundy and gold theme. Every table has its own QR code. Scanning it opens the menu with the table number shown. The menu page has five buttons: **Menu, Instagram, Google Review, WhatsApp and Call**. The WhatsApp message is pre-filled with the table number.

Guests first choose **Food** or **Beverages**, each with its own animated card and transition (steam for food, bubbles for beverages). A Food | Beverages switch stays at the top of the menu, with Veg / Non-veg filters for food and Alcohol / No alcohol filters for beverages.

The owner manages everything from the **admin panel** at `/admin`:
- change prices, names and descriptions for both the **Food menu** and the **Beverages menu** (drinks can have several sizes, e.g. 60 ml / 180 ml / Bottle, or show text such as MRP)
- mark dishes "Not available"
- add, remove or reorder dishes and categories
- edit the Instagram, Google review, WhatsApp and phone links
- set the number of tables and print their QR codes
- change the admin password

## Run it

Requires Node.js 22.

```bash
npm install
npm start            # runs on port 3000 (set PORT=8080 to change)
```

- Customer menu: `http://your-domain/` or `http://your-domain/t/5` (table 5)
- Admin panel: `http://your-domain/admin`

**Default admin password: `craveo@2026`**. Change it from Admin → Password on the first login. To use a different starting password, set `ADMIN_PASSWORD` before the first run.

## Deploying on Vercel

Vercel can't save files, so the admin panel saves to an **Upstash Redis** database (free tier is plenty).

1. Push this folder to GitHub and import it in Vercel (no build settings needed).
2. In the Vercel project, open **Storage → Create / Connect Database → Upstash (Redis)**. Pick the free plan and connect it to this project. Vercel adds the `KV_REST_API_URL` and `KV_REST_API_TOKEN` variables automatically.
3. **Redeploy** (Deployments → ⋯ → Redeploy) so the app picks up the variables.
4. Open `/admin`, log in with `craveo@2026`, and change the password.

The first time it runs, the database is filled from `seed.js`. After that, the database is the source of truth, so editing those files and redeploying won't change the live menu. Use the admin panel instead.

Until a database is connected, the menu still works, but the admin panel shows a "Saving is not set up yet" notice and won't save.

## Deploying on a VPS

Without the Redis variables, the app saves to the `data/` folder instead. Keep that folder on persistent storage and use HTTPS.

```bash
npm install --omit=dev
npm i -g pm2
PORT=3000 pm2 start server.js --name craveo-menu
pm2 save && pm2 startup
# then point Nginx (with SSL) at localhost:3000
```

## QR codes

After the site is live, open Admin → Restaurant Info and set **Website address** (e.g. `https://menu.craveo.in`). Then go to **Table QR Codes**. Each table gets a 4×6 inch standee: the front has its QR code, and the back has About us, hours, address and contact details (edit them under Restaurant Info). Press **Print fronts + backs** for double-sided printing (front, back, front, back…), or print **Fronts only** / **Back side only**. Each card can also be downloaded as a PNG or SVG for a printer.

QR codes point to `<website>/t/<table number>`. Do this step before printing. If the domain changes later, the printed codes need to be reprinted.

## Files

```
server.js            Express server and API
seed.js              starting menu and links (used on first run)
store.js             storage: Upstash Redis on Vercel, data/ files elsewhere
vercel.json          Vercel routes for /t/<table> and /admin
data/menu.json       the menu (categories, dishes, prices)
data/settings.json   links, phone numbers, number of tables, website address
data/auth.json       admin password hash (created on first run)
data/backups/        automatic copy before every save (last 30 kept)
public/index.html    customer menu
public/admin.html    admin panel
public/assets/       logo and icon
```

On a VPS, undo a bad save by copying the right file from `data/backups/` back over `data/menu.json`. On Vercel, the last 30 versions are kept in Redis under `craveo:backups:menu`.

## Bar menu upgrade

If the menu was already live before the bar menu was added, the first visit after deploying adds the bar menu from `seed.js` automatically. All food prices the owner changed are kept, and a backup of the previous menu is saved first. This happens only once, so a bar category the owner later deletes stays deleted.
