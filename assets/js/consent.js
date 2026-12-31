/* ToolkitSmith — lightweight cookie/analytics consent banner.
   Stores the visitor's choice in localStorage; loads optional analytics only after consent. */
(function () {
  var STORAGE_KEY = 'toolkitsmith-consent-v1';
  var cfg = window.TOOLKITSMITH_CONFIG || {};

  function loadAnalytics() {
    var token = cfg.cloudflareAnalyticsToken;
    if (!token || document.querySelector('script[data-cf-beacon]')) return;
    var s = document.createElement('script');
    s.defer = true;
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: token }));
    document.head.appendChild(s);
  }

  function choose(value) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch (_) {}
    var el = document.getElementById('ts-consent');
    if (el) el.remove();
    if (value === 'accepted') loadAnalytics();
  }

  function renderBanner() {
    if (document.getElementById('ts-consent')) return;
    var bar = document.createElement('div');
    bar.id = 'ts-consent';
    bar.className = 'ts-consent';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-live', 'polite');
    bar.setAttribute('aria-label', 'Cookie and analytics consent');
    bar.innerHTML =
      '<div class="ts-consent-inner">' +
        '<p>We use optional analytics (Cloudflare Web Analytics) to understand how the tools are used. No files or personal data are collected. <a href="/privacy/">Privacy Policy</a></p>' +
        '<div class="ts-consent-actions">' +
          '<button type="button" class="ts-consent-decline" data-consent="declined">Decline</button>' +
          '<button type="button" class="ts-consent-accept" data-consent="accepted">Accept analytics</button>' +
        '</div>' +
      '</div>';
    bar.addEventListener('click', function (event) {
      var btn = event.target.closest('[data-consent]');
      if (btn) choose(btn.getAttribute('data-consent'));
    });
    document.body.appendChild(bar);
  }

  function init() {
    var stored = null;
    try { stored = localStorage.getItem(STORAGE_KEY); } catch (_) {}
    if (stored === 'accepted') { loadAnalytics(); return; }
    if (stored === 'declined') return;
    renderBanner();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
