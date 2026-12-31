/* ==========================================================================
   ToolkitSmith — configuration & monetization
   --------------------------------------------------------------------------
   1) Google AdSense (display ads)
      - Apply at https://www.google.com/adsense → add your site.
      - Put your publisher ID in `adsense.client`  (format: "ca-pub-1234567890123456").
      - Create Ad units (Display / Multiplex) and paste each slot ID below.
      - Ad slots:
          top     → leaderboard under the hero (homepage)
          inline  → under the tool widget on every tool page
          sidebar → 300x250 / sticky box next to tool content
          footer  → above the footer
   2) Other networks / CPI app-install offers
      - Paste any network's ad HTML (Adsterra, Monetag, PropellerAds, etc.)
        into `customAds.<slot>` — it overrides AdSense for that slot.
      - App-install / CPA offers: add them to `offers` (paid per click or
        per install by the CPA network). Shown as a "Sponsored" card list.
      - Popunder / interstitial scripts go in `customScripts.head` (raw HTML).
   3) Set showAdPlaceholders to false once real ads are live.
   ========================================================================== */
window.TOOLKITSMITH_CONFIG = {
  siteName: 'ToolkitSmith',
  siteUrl: 'https://toolkitsmith.com', // used in docs only

  showAdPlaceholders: false,

  // Cloudflare Web Analytics token (Cloudflare dashboard → Web Analytics → JS snippet).
  // Loaded only after the visitor accepts analytics in the consent banner.
  cloudflareAnalyticsToken: '659c6f2b244e4c83aa459e808401b07b',

  adsense: {
    client: '', // 'ca-pub-________________'
    slots: {
      top: '',
      inline: '',
      sidebar: '',
      footer: ''
    }
  },

  customAds: {
    top: '',
    inline: '',
    sidebar: '',
    footer: ''
  },

  customScripts: {
    head: ''
  },

  /* Example:
  offers: [
    { title: 'Puzzle Blast — Free', desc: 'Install now', url: 'https://your-cpa-network.com/aff_c?offer_id=123', cta: 'Install' }
  ]
  */
  offers: []
};
