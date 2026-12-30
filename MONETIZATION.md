# ToolkitSmith — Monetization Guide (Google AdSense + CPI/CPA offers)

Everything ad-related lives in **`assets/js/config.js`**. You paste your IDs there; the
app loads the right script and renders ads into the reserved slots on every page.

## Ad slots already designed into the layout

| Key | Where it appears |
|---|---|
| `top` | Leaderboard under the homepage hero |
| `inline` | Under the tool widget on every one of the 150 tool pages |
| `sidebar` | 300×250 / sticky box beside the tool content |
| `footer` | Above the footer on the homepage |

While no IDs are configured, a subtle "Advertisement" placeholder is shown.
Set `showAdPlaceholders: false` once real ads are live.

---

## 1) Google AdSense (display ads) — the main step

1. Deploy the site to a real domain (HTTPS). AdSense needs a live site you own.
2. Apply at **https://adsense.google.com** → "Get started" → add your domain.
3. AdSense gives you a **publisher ID** like `ca-pub-1234567890123456`.
4. In `assets/js/config.js`:

   ```js
   adsense: {
     client: 'ca-pub-1234567890123456',
     slots: {
       top: '1111111111',      // ad unit IDs from AdSense → Ads → By ad unit
       inline: '2222222222',
       sidebar: '3333333333',
       footer: '4444444444'
     }
   }
   ```

5. In AdSense create **Display ads** units (one per slot), copy each **data-ad-slot** ID.
6. Upload the updated `config.js`. The loader injects the AdSense script and renders
   `<ins class="adsbygoogle">` in every slot automatically.
7. Put your publisher ID in `ads.txt` and uncomment the line:
   `google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0`

**Approval tips (important):**
- The site already ships with content-rich tool pages, privacy policy, terms, about and
  contact pages, sitemap and fast static hosting on `https://toolkitsmith.com` — the main
  things reviewers check.
- Support contact is `support@toolkitsmith.com` (set in `/contact/`, `/about/` and legal pages).
- Only place ads on the reserved slots. Never put ads next to or disguised as tool buttons
  (AdSense policy violation).

---

## 2) App-install / CPA offers (pay-per-click or pay-per-install)

Networks such as **Adsterra, Monetag, PropellerAds, Galaksion, Clickadu** (banner/popunder/
interstitial) and **CPA networks** (CPAlead, OGAds, AdBlueMedia, offer walls) pay per click,
lead or app install. You only need a link or a snippet.

### Option A — "Sponsored app" offer cards (recommended, policy-safe)

In `config.js`:

```js
offers: [
  { title: 'Puzzle Blast — Free', desc: 'Install & reach level 10', url: 'https://your-cpa-network.com/aff_c?offer_id=123', cta: 'Install' },
  { title: 'Racing Pro', desc: 'Free to play', url: 'https://...', cta: 'Download' }
]
```

The homepage renders them as clearly-labelled sponsored cards at the bottom of the page.

### Option B — paste a network's raw ad code

```js
customAds: {
  top: '<script>...network banner code...</script>',
  inline: '<div class="your-native-widget"></div>',
  sidebar: '',
  footer: ''
}
```

Any slot with a `customAds` value overrides AdSense for that slot.

### Option C — popunder / interstitial scripts

```js
customScripts: { head: '<script src="https://..."></script>' }
```

Use sparingly: popunders can hurt UX and AdSense approval. Prefer banners, native offers and
rewarded "continue" interstitials.

---

## Compliance checklist

- Keep a **privacy policy** (already included at `/privacy/`) that mentions cookies/ads.
- Add a **cookie consent banner** if you serve personalised ads to EU/UK visitors (CMP such
  as Google Funding Choices / CookieYes) — required by Google's EU user consent policy.
- Make sponsored links clearly distinguishable and use `rel="sponsored noopener"` (done).
- Don't click your own ads / offers, and never modify ad code to trigger clicks.

---

## Search Console & analytics (before applying)

- Verify `https://toolkitsmith.com/` in Google Search Console with the repo's
  `google3e927c3ee128cf56.html` verification file and submit `sitemap.xml`.
- Add a privacy-friendly analytics snippet (or Cloudflare Web Analytics) in
  `assets/js/config.js` → `customScripts.head`; the privacy policy already describes
  aggregate analytics and Google AdSense cookies.

## Rough revenue levers

| Lever | What to do |
|---|---|
| Traffic | All 150 tool pages are indexed; target search terms like "merge pdf", "compress image", "kg to lbs" |
| RPM | Use all four slots, but keep pages fast — the app is static with locally bundled libs |
| Offline users | The PWA keeps users returning; visits with ads only work online anyway |
| Extra | Add more tools in `tools-data.js` → each new page is another indexed landing page |
