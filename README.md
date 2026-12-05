# Craveo Digital Menu

A QR-code menu for Craveo, in the burgundy and gold theme. Every table has its own QR code. Scanning it opens the menu with the table number shown. The menu page has five buttons: **Menu, Instagram, Google Review, WhatsApp and Call**. The WhatsApp message is pre-filled with the table number.

The owner manages everything from the **admin panel** at `/admin`:
- change prices, names and descriptions
- mark dishes "Not available"
- add, remove or reorder dishes and categories
- edit the Instagram, Google review, WhatsApp and phone links
- set the number of tables and print their QR codes
- change the admin password

## Run it

Requires Node.js 18 or newer.

```bash
npm install
npm start            # runs on port 3000 (set PORT=8080 to change)
```

- Customer menu: `http://your-domain/` or `http://your-domain/t/5` (table 5)
- Admin panel: `http://your-domain/admin`

**Default admin password: `craveo@2026`**. Change it from Admin → Password on the first login. To use a different starting password, set `ADMIN_PASSWORD` before the first run.

## Deploying

This is a normal Node/Express app, so it runs on any VPS (with PM2 + Nginx) or on a host such as Railway or Render. Two things matter:

1. **Keep the `data/` folder on persistent storage.** Prices, settings and the password are saved there. On Railway or Render, attach a volume and set `DATA_DIR=/path/to/volume`, then copy the two JSON files from `data/` into it once. Without a persistent volume, the owner's price changes are lost every time the app redeploys.
2. **Use HTTPS** (Nginx + Let's Encrypt, or the host's built-in SSL).

Example on a VPS:

```bash
npm install --omit=dev
npm i -g pm2
PORT=3000 pm2 start server.js --name craveo-menu
pm2 save && pm2 startup
# then point Nginx (with SSL) at localhost:3000
```

## QR codes

After the site is live, open Admin → Restaurant Info and set **Website address** (e.g. `https://menu.craveo.in`). Then go to **Table QR Codes** and press **Print all QR cards** (4 cards per A4 page). Each card can also be downloaded as a PNG or SVG for a printer.

QR codes point to `<website>/t/<table number>`. Do this step before printing. If the domain changes later, the printed codes need to be reprinted.

## Files

```
server.js            Express server and API
data/menu.json       the menu (categories, dishes, prices)
data/settings.json   links, phone numbers, number of tables, website address
data/auth.json       admin password hash (created on first run)
data/backups/        automatic copy before every save (last 30 kept)
public/index.html    customer menu
public/admin.html    admin panel
public/assets/       logo and icon
```

To undo a bad save, copy the right file from `data/backups/` back over `data/menu.json`.
