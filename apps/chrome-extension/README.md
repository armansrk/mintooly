# ToolkitSmith — Chrome Extension (Manifest V3)

A 360 px toolbar popup that searches the 181 free tools of [toolkitsmith.com](https://toolkitsmith.com) and opens any of them in a new tab. No host permissions, no remote code, no external fonts or CDNs.

```
apps/chrome-extension/
├── extension/            unpacked MV3 extension (manifest.json, popup.html/css/js, tools.json, icons/)
├── tools.json            generated catalog snapshot (identical copy ships in extension/tools.json)
├── tools/
│   ├── build-tools-json.mjs   parse assets/js/tools-data.js → tools.json
│   ├── build-icons.mjs        rasterize assets/icon.svg → 16/32/48/128 PNGs (sharp)
│   ├── verify.mjs             JSON, manifest reference, CSP and icon checks
│   └── pack.py                build the extension zip and the source zip
├── tests/popup.test.mjs  jsdom DOM test for the popup
└── dist/                 built zips (not tracked in the source zip)
```

## Load unpacked (Try it now)

1. Open `chrome://extensions` in Chrome (or `edge://extensions` in Edge).
2. Turn on **Developer mode** (top right).
3. Click **Load unpacked** and select the `apps/chrome-extension/extension/` folder.
4. Pin **ToolkitSmith — 181 Free Tools** from the extensions menu; click it to open the popup.
5. Type to filter (title, slug, description, category), click a result or press `Enter` to open the first result. Use the category chips to narrow down; the chosen category is remembered via `chrome.storage.local`.

Alternatively, drag `dist/toolkitsmith-chrome-extension-v1.0.0.zip` onto the `chrome://extensions` page — Chrome will unpack and install it.

## Rebuild

Requires Node 20+, Python 3 for zipping, and the repo checkout (so `assets/js/tools-data.js` and `assets/icon.svg` are reachable at `../../`).

```bash
cd apps/chrome-extension
npm install                 # jsdom + sharp (dev only; node_modules is never zipped)
npm run build:data          # assets/js/tools-data.js → tools.json + extension/tools.json (fails on slug/count mismatch)
npm run build:icons         # assets/icon.svg → extension/icons/icon{16,32,48,128}.png
npm run verify              # JSON parse, manifest references, PNG headers, description length
npm test                    # jsdom popup test (181 tools render, search, Enter, chips, footer)
npm run package             # dist/toolkitsmith-chrome-extension-v1.0.0.zip + source zip
```

`npm run package` writes the extension zip with `manifest.json` at the zip root and a source zip that excludes `node_modules/` and `dist/`.

## Publish to the Chrome Web Store

1. Register as a Chrome Web Store developer at <https://chrome.google.com/webstore/devconsole> (one-time **5 USD** registration fee, paid by card).
2. Zip the contents of `extension/` with `manifest.json` at the root — `npm run package` already does this.
3. In the developer console choose **New item**, upload `dist/toolkitsmith-chrome-extension-v1.0.0.zip`.
4. Fill in the store listing: name, short description, detailed description, the 128 px icon, at least one 1280×800 or 640×480 screenshot, and the privacy tab. Declare that the extension uses only the `storage` permission and does not collect or transmit personal data.
5. Submit for review. Review usually takes from a few hours to a few days; after approval the listing is public.

### Iran caveat

- The 5 USD developer registration is charged to an international card through Google Payments, and the developer console and payout/billing details may be restricted or blocked for accounts and cards associated with Iran. Registration may therefore not complete.
- Even if publishing is blocked, the extension works fully offline-capable and can be **sideloaded** via `Load unpacked` (permanent on your own Chrome; enterprise policy can force-install a self-hosted CRX) or simply **shared as the zip** — anyone can unpack it with the steps above.
- No part of the extension depends on a Google account or any paid service.
