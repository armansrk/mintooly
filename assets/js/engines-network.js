/* Network testing engines — client-side checks against public CORS-enabled services. */
(function () {
  const { h, ui, registerEngine } = Nivra;

  const statusLine = (testid) => {
    const el = h('p', { class: 'tn-status', role: 'status', 'aria-live': 'polite', 'data-testid': testid });
    return {
      el,
      set(text, tone) {
        el.textContent = text;
        el.classList.toggle('err', tone === 'error');
      }
    };
  };

  const normalizeDomain = (raw) => {
    let s = String(raw || '').trim();
    if (!s) return '';
    s = s.replace(/^[a-z][a-z0-9+.-]*:\/\//i, '').split(/[/?#]/)[0];
    s = s.replace(/\.+$/, '').toLowerCase();
    if (!s) return '';
    try {
      const host = new URL('http://' + s).hostname;
      return host.replace(/\.+$/, '');
    } catch (e) {
      return '';
    }
  };

  const isValidDomain = (d) => d.length <= 253 && /^(?=.{1,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(d) || /^[a-z0-9-]{1,63}$/.test(d);

  const fetchTimed = (url, opts = {}, ms = 8000, outerSignal) => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    const onOuter = () => ctrl.abort();
    if (outerSignal) outerSignal.addEventListener('abort', onOuter);
    return fetch(url, Object.assign({}, opts, { signal: ctrl.signal })).finally(() => {
      clearTimeout(timer);
      if (outerSignal) outerSignal.removeEventListener('abort', onOuter);
    });
  };

  /* ============================ Internet Speed Test ============================ */
  registerEngine('speedTest', (mount) => {
    const dl = h('strong', { 'data-testid': 'download-speed', text: '—' });
    const ul = h('strong', { 'data-testid': 'upload-speed', text: '—' });
    const lat = h('strong', { 'data-testid': 'latency', text: '—' });
    const status = statusLine('status');
    let runId = 0;
    let currentCtrl = null;

    const stat = (label, el) => h('div', { class: 'tn-stat' }, h('span', { text: label }), el);

    const run = async () => {
      const my = ++runId;
      if (currentCtrl) currentCtrl.abort();
      const ctrl = new AbortController();
      currentCtrl = ctrl;
      dl.textContent = '—'; ul.textContent = '—'; lat.textContent = '—';
      status.set('Running — measuring latency…');
      try {
        const latSamples = [];
        for (let i = 0; i < 4; i++) {
          const t0 = performance.now();
          const r = await fetchTimed('https://speed.cloudflare.com/__down?bytes=0&_=' + Date.now() + '-' + i, { cache: 'no-store' }, 8000, ctrl.signal);
          if (!r.ok) throw new Error('HTTP ' + r.status);
          await r.arrayBuffer();
          latSamples.push(performance.now() - t0);
          if (my !== runId) return;
        }
        latSamples.sort((a, b) => a - b);
        const min = latSamples[0];
        const median = latSamples[Math.floor(latSamples.length / 2)];
        lat.textContent = min.toFixed(1) + ' ms';
        lat.title = 'Min ' + min.toFixed(1) + ' ms, median ' + median.toFixed(1) + ' ms';

        if (my !== runId) return;
        status.set('Running — measuring download speed…');
        const dctrl = new AbortController();
        const onRunAbort = () => dctrl.abort();
        ctrl.signal.addEventListener('abort', onRunAbort);
        const dTimer = setTimeout(() => dctrl.abort(), 8000);
        const dStart = performance.now();
        let bytes = 0;
        try {
          const res = await fetch('https://speed.cloudflare.com/__down?bytes=25000000&_=' + Date.now(), { cache: 'no-store', signal: dctrl.signal });
          if (!res.ok) throw new Error('HTTP ' + res.status);
          if (res.body && res.body.getReader) {
            const reader = res.body.getReader();
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              bytes += value.byteLength;
              const secs = (performance.now() - dStart) / 1000;
              if (secs > 0.02) dl.textContent = (bytes * 8 / secs / 1e6).toFixed(2) + ' Mbps';
              if (my !== runId) return;
            }
          } else {
            const buf = await res.arrayBuffer();
            bytes = buf.byteLength;
          }
        } catch (err) {
          if (err.name !== 'AbortError') throw err;
          if (my !== runId) return;
        } finally {
          clearTimeout(dTimer);
          ctrl.signal.removeEventListener('abort', onRunAbort);
        }
        const dSecs = (performance.now() - dStart) / 1000;
        if (!bytes || dSecs <= 0) throw new Error('Download returned no data');
        dl.textContent = (bytes * 8 / dSecs / 1e6).toFixed(2) + ' Mbps';
        if (my !== runId) return;

        status.set('Running — measuring upload speed…');
        const size = 2 * 1024 * 1024;
        const payload = new Uint8Array(size);
        if (window.crypto && window.crypto.getRandomValues) {
          for (let off = 0; off < size; off += 65536) {
            window.crypto.getRandomValues(payload.subarray(off, Math.min(off + 65536, size)));
          }
        } else {
          for (let i = 0; i < size; i++) payload[i] = i & 255;
        }
        const uStart = performance.now();
        const ures = await fetchTimed('https://speed.cloudflare.com/__up', { method: 'POST', body: payload, cache: 'no-store' }, 10000, ctrl.signal);
        if (!ures.ok) throw new Error('HTTP ' + ures.status);
        await ures.arrayBuffer();
        const uSecs = (performance.now() - uStart) / 1000;
        if (!uSecs || uSecs <= 0) throw new Error('Upload timing failed');
        ul.textContent = (size * 8 / uSecs / 1e6).toFixed(2) + ' Mbps';
        if (my !== runId) return;
        status.set('Done — measured against Cloudflare (speed.cloudflare.com)');
      } catch (err) {
        if (my !== runId) return;
        if (err && err.name === 'AbortError') {
          status.set('Error — the test timed out. Cloudflare (speed.cloudflare.com) did not answer within 8 seconds.', 'error');
        } else {
          status.set('Error — could not reach Cloudflare (speed.cloudflare.com): ' + (err && err.message ? err.message : 'network error') + '. Check your connection or an ad-blocker and try again.', 'error');
        }
      }
    };

    const btn = ui.button('Start speed test', run, 'primary', { 'data-testid': 'start-speed' });
    mount.append(
      h('div', { class: 'tn-stats-grid' }, stat('Download', dl), stat('Upload', ul), stat('Latency', lat)),
      ui.actions(btn),
      status.el,
      ui.notice('Browser speed tests are capped by your device’s CPU, JavaScript, Wi-Fi and the CDN edge. They are not line-rate meters — very fast connections (above ~500 Mbps) and restricted routes can read low. Close other tabs and downloads while testing.', 'info')
    );
    status.set('Ready — press Start speed test');
  });

  /* ============================ Ping Test & Jitter ============================ */
  registerEngine('pingTest', (mount) => {
    const TARGETS = [
      { name: 'Cloudflare', url: 'https://www.cloudflare.com/cdn-cgi/trace' },
      { name: 'GitHub', url: 'https://github.com/favicon.ico' },
      { name: 'Example', url: 'https://example.com/' },
      { name: 'HTTPBin', url: 'https://httpbin.org/get' },
      { name: 'ToolkitSmith', url: '/assets/icon.svg', local: true },
      { name: 'Google', url: 'https://www.google.com/favicon.ico' }
    ];
    const SAMPLES = 5;
    const TIMEOUT = 4000;
    const status = statusLine('status');
    const avgEl = h('strong', { 'data-testid': 'ping-avg', text: '—' });
    const jitEl = h('strong', { 'data-testid': 'ping-jitter', text: '—' });
    const lossEl = h('strong', { 'data-testid': 'ping-loss', text: '—' });
    const tbody = h('tbody');
    const rows = new Map();

    for (const t of TARGETS) {
      const cells = {
        avg: h('td', { text: '—' }), min: h('td', { text: '—' }), max: h('td', { text: '—' }),
        jitter: h('td', { text: '—' }), loss: h('td', { text: '—' })
      };
      const tr = h('tr', { 'data-testid': 'ping-row', 'data-target': t.name, 'data-status': 'pending' },
        h('td', { text: t.name }), cells.avg, cells.min, cells.max, cells.jitter, cells.loss);
      rows.set(t.name, { tr, cells });
      tbody.append(tr);
    }

    let runId = 0;

    const probe = async (target) => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), TIMEOUT);
      try {
        const base = target.url;
        const url = base + (base.includes('?') ? '&' : '?') + 'cb=' + Date.now() + Math.random().toString(36).slice(2);
        const opts = { cache: 'no-store', signal: ctrl.signal };
        opts.mode = target.local ? 'same-origin' : 'no-cors';
        await fetch(url, opts);
      } finally {
        clearTimeout(timer);
      }
    };

    const run = async () => {
      const my = ++runId;
      status.set('Running — sending HTTP requests to 6 targets…');
      avgEl.textContent = '—'; jitEl.textContent = '—'; lossEl.textContent = '—';
      for (const t of TARGETS) {
        const r = rows.get(t.name);
        r.tr.dataset.status = 'pending';
        r.cells.avg.textContent = '—'; r.cells.min.textContent = '—'; r.cells.max.textContent = '—';
        r.cells.jitter.textContent = '—'; r.cells.loss.textContent = '—';
      }

      const allSamples = [];
      const allDiffs = [];
      let failed = 0, attempts = 0;

      await Promise.all(TARGETS.map(async (target) => {
        const r = rows.get(target.name);
        const times = [];
        let targetFailed = 0;
        try {
          await probe(target); // warm-up: DNS + TLS are usually paid here
        } catch (e) { /* warm-up failure is reported by the measured samples */ }
        if (my !== runId) return;
        for (let i = 0; i < SAMPLES; i++) {
          if (my !== runId) return;
          attempts++;
          const t0 = performance.now();
          try {
            await probe(target);
            times.push(performance.now() - t0);
          } catch (e) {
            targetFailed++;
            failed++;
          }
        }
        if (my !== runId) return;
        allSamples.push(...times);
        for (let i = 1; i < times.length; i++) allDiffs.push(Math.abs(times[i] - times[i - 1]));
        const lossPct = (targetFailed / SAMPLES) * 100;
        r.cells.loss.textContent = lossPct.toFixed(0) + '%';
        if (times.length) {
          const avg = times.reduce((a, b) => a + b, 0) / times.length;
          const min = Math.min(...times), max = Math.max(...times);
          let jitter = 0;
          for (let i = 1; i < times.length; i++) jitter += Math.abs(times[i] - times[i - 1]);
          if (times.length > 1) jitter /= (times.length - 1);
          r.cells.avg.textContent = avg.toFixed(1) + ' ms';
          r.cells.min.textContent = min.toFixed(1) + ' ms';
          r.cells.max.textContent = max.toFixed(1) + ' ms';
          r.cells.jitter.textContent = jitter.toFixed(1) + ' ms';
          r.tr.dataset.status = targetFailed === SAMPLES ? 'error' : 'done';
        } else {
          r.tr.dataset.status = 'error';
        }
      }));

      if (my !== runId) return;
      if (!allSamples.length) {
        status.set('Error — none of the targets could be reached from this browser. Check your connection, firewall or content blocker.', 'error');
        return;
      }
      const avgAll = allSamples.reduce((a, b) => a + b, 0) / allSamples.length;
      const jitterAll = allDiffs.length ? allDiffs.reduce((a, b) => a + b, 0) / allDiffs.length : 0;
      avgEl.textContent = avgAll.toFixed(1) + ' ms';
      jitEl.textContent = jitterAll.toFixed(1) + ' ms';
      lossEl.textContent = attempts ? ((failed / attempts) * 100).toFixed(0) + '%' : '—';
      status.set('Done — HTTP round-trip times measured from your browser');
    };

    const btn = ui.button('Run ping test', run, 'primary', { 'data-testid': 'start-ping' });
    mount.append(
      h('div', { class: 'tn-stats-grid' },
        h('div', { class: 'tn-stat' }, h('span', { text: 'Average' }), avgEl),
        h('div', { class: 'tn-stat' }, h('span', { text: 'Jitter' }), jitEl),
        h('div', { class: 'tn-stat' }, h('span', { text: 'Packet loss' }), lossEl)),
      ui.actions(btn),
      status.el,
      h('div', { class: 'tn-table-wrap' },
        h('table', { class: 'tn-table' },
          h('thead', {}, h('tr', {}, ['Target', 'Avg', 'Min', 'Max', 'Jitter', 'Loss'].map((c) => h('th', { text: c })))),
          tbody)),
      ui.notice('This measures HTTP request round-trip time from your browser, not ICMP ping. The first request to each host includes DNS and TLS setup; later samples reuse the connection. Network paths, firewalls and CDNs can make these numbers differ from a terminal ping.', 'info')
    );
    run();
  });

  /* ============================ What Is My IP? ============================ */
  registerEngine('whatIsMyIp', (mount) => {
    const ipEl = h('strong', { 'data-testid': 'ip', text: '—' });
    const countryEl = h('strong', { 'data-testid': 'country', text: '—' });
    const cityEl = h('strong', { 'data-testid': 'city', text: '—' });
    const ispEl = h('strong', { 'data-testid': 'isp', text: '—' });
    const status = statusLine('status');
    const failures = h('details', { class: 'tn-failures' }, h('summary', { text: 'Provider attempts' }), h('ul', {}));
    const note = h('p', { class: 'tn-hint', text: '' });
    let runId = 0;

    const PROVIDERS = [
      {
        name: 'Cloudflare', url: 'https://speed.cloudflare.com/meta',
        parse(d) {
          const ip = d.clientIp || d.ip;
          if (!ip) throw new Error('no IP in response');
          return { ip, country: d.country || '', city: d.city || '', isp: d.asOrganization || '', label: 'Cloudflare' + (d.colo ? ' (' + d.colo + ')' : '') };
        }
      },
      {
        name: 'ipwho.is', url: 'https://ipwho.is/',
        parse(d) {
          if (d.success === false) throw new Error(d.message || 'lookup failed');
          if (!d.ip) throw new Error('no IP in response');
          return { ip: d.ip, country: d.country || '', city: d.city || '', isp: (d.connection && d.connection.isp) || '', label: 'ipwho.is' };
        }
      },
      {
        name: 'ipify', url: 'https://api.ipify.org?format=json',
        parse(d) {
          if (!d.ip) throw new Error('no IP in response');
          return { ip: d.ip, country: '', city: '', isp: '', label: 'ipify' };
        }
      }
    ];

    const setFields = (v) => {
      ipEl.textContent = v.ip || '—';
      countryEl.textContent = v.country || '—';
      cityEl.textContent = v.city || '—';
      ispEl.textContent = v.isp || '—';
    };

    const run = async () => {
      const my = ++runId;
      status.set('Running — asking public IP services…');
      setFields({});
      note.textContent = '';
      failures.querySelector('ul').innerHTML = '';
      const log = [];
      for (const p of PROVIDERS) {
        if (my !== runId) return;
        try {
          const res = await fetchTimed(p.url, { cache: 'no-store', headers: { accept: 'application/json' } }, 6000);
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const data = await res.json();
          const v = p.parse(data || {});
          if (my !== runId) return;
          setFields(v);
          if (!v.country && !v.city) {
            note.textContent = 'Answered by ' + v.label + ', which returns only the IP address — no country, city or ISP. Reload to try a provider with location data.';
          }
          log.push(p.name + ': OK');
          failures.querySelector('ul').replaceChildren(...log.map((l) => h('li', { text: l })));
          status.set('Done — answered by ' + v.label);
          return;
        } catch (err) {
          log.push(p.name + ': failed (' + (err && err.name === 'AbortError' ? 'timed out' : (err && err.message) || 'network error') + ')');
        }
      }
      if (my !== runId) return;
      failures.querySelector('ul').replaceChildren(...log.map((l) => h('li', { text: l })));
      status.set('Error — none of the public IP services answered. Check your connection or blocker and try again.', 'error');
    };

    const btn = ui.button('Refresh', run, 'primary', { 'data-testid': 'refresh-ip' });
    mount.append(
      h('div', { class: 'tn-stats-grid' },
        h('div', { class: 'tn-stat' }, h('span', { text: 'IP address' }), ipEl),
        h('div', { class: 'tn-stat' }, h('span', { text: 'Country' }), countryEl),
        h('div', { class: 'tn-stat' }, h('span', { text: 'City' }), cityEl),
        h('div', { class: 'tn-stat' }, h('span', { text: 'ISP / organisation' }), ispEl)),
      ui.actions(btn),
      status.el,
      note,
      failures,
      ui.notice('The lookup request goes straight from your browser to Cloudflare, ipwho.is and ipify — ToolkitSmith never sees your IP. Results reflect the public address those providers see, which may differ from the IP shown on your device if you use a VPN or proxy.', 'info')
    );
    run();
  });

  /* ============================ WebRTC Leak Test ============================ */
  registerEngine('webrtcLeak', (mount) => {
    const list = h('ul', { class: 'tn-candidate-list', 'data-testid': 'webrtc-candidates' });
    const verdict = h('div', { class: 'tn-notice', 'data-testid': 'webrtc-verdict', text: 'Waiting for test…' });
    const status = statusLine('webrtc-status');
    let runId = 0;
    let activePc = null;

    const parseCandidate = (c) => {
      const line = String(c.candidate || '');
      const parts = line.trim().split(/\s+/);
      let addr = parts[4] || c.address || '';
      let type = c.type || '';
      const typIdx = parts.indexOf('typ');
      if (typIdx >= 0 && parts[typIdx + 1]) type = parts[typIdx + 1];
      if (addr.startsWith('candidate:')) addr = parts[4] || '';
      return { type: type || 'unknown', address: addr };
    };

    const isPrivate = (addr) => {
      if (!addr) return false;
      if (/^(10\.|192\.168\.|127\.|169\.254\.)/.test(addr)) return true;
      if (/^172\.(1[6-9]|2\d|3[01])\./.test(addr)) return true;
      if (/^(fc|fd|fe80)/i.test(addr)) return true;
      return false;
    };

    const isMdns = (addr) => /\.local\.?$/i.test(addr);

    const run = async () => {
      const my = ++runId;
      if (activePc) { try { activePc.close(); } catch (e) { /* ignore */ } activePc = null; }
      if (!window.RTCPeerConnection) {
        status.set('Error — this browser does not expose RTCPeerConnection.', 'error');
        verdict.textContent = 'WebRTC is not available in this browser.';
        return;
      }
      status.set('Running — gathering ICE candidates (up to 5 seconds)…');
      list.replaceChildren();
      verdict.className = 'tn-notice';
      verdict.textContent = 'Gathering candidates…';

      const seen = new Set();
      const entries = [];
      const render = () => {
        if (my !== runId) return;
        list.replaceChildren(...entries.map((e) => h('li', { text: e.type + ' — ' + e.address })));
      };

      const gathered = await new Promise((resolve) => {
        const cands = [];
        let pc;
        try {
          pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.cloudflare.com:3478' }, { urls: 'stun:stun.l.google.com:19302' }] });
        } catch (err) {
          resolve({ error: err, cands });
          return;
        }
        activePc = pc;
        let finished = false;
        const finish = () => {
          if (finished) return;
          finished = true;
          try { pc.close(); } catch (e) { /* ignore */ }
          if (activePc === pc) activePc = null;
          resolve({ cands });
        };
        pc.onicecandidate = (ev) => {
          if (my !== runId) { finish(); return; }
          if (!ev.candidate) { finish(); return; }
          cands.push(ev.candidate);
          const p = parseCandidate(ev.candidate);
          if (!p.address) return;
          const key = p.type + '|' + p.address;
          if (seen.has(key)) return;
          seen.add(key);
          entries.push(p);
          render();
        };
        try {
          pc.createDataChannel('toolkitsmith-leak-test');
          pc.createOffer().then((offer) => pc.setLocalDescription(offer)).catch(() => {});
        } catch (e) { finish(); return; }
        setTimeout(finish, 5000);
      });

      if (my !== runId) return;
      let publicIp = null;
      let publicNote = '';
      try {
        const res = await fetchTimed('https://api.ipify.org?format=json', { cache: 'no-store' }, 5000);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const d = await res.json();
        publicIp = d && d.ip ? d.ip : null;
        if (!publicIp) throw new Error('no IP');
      } catch (err) {
        publicNote = ' (public-IP comparison unavailable)';
      }
      if (my !== runId) return;

      if (gathered.error) {
        status.set('Error — could not start WebRTC: ' + (gathered.error.message || 'unknown error'), 'error');
        verdict.textContent = 'WebRTC could not be started.';
        return;
      }

      let privateAddrs = [];
      let mdnsAddrs = [];
      let publicAddrs = [];
      for (const e of entries) {
        if (isMdns(e.address)) mdnsAddrs.push(e.address);
        else if (isPrivate(e.address)) privateAddrs.push(e.address);
        else publicAddrs.push(e.address);
      }
      privateAddrs = [...new Set(privateAddrs)];
      publicAddrs = [...new Set(publicAddrs)];

      if (!entries.length) {
        verdict.className = 'tn-notice warn';
        verdict.textContent = 'No ICE candidates were gathered. WebRTC may be disabled, blocked by your network, or your browser hid every candidate. No local IP was exposed in this test.';
      } else if (privateAddrs.length) {
        verdict.className = 'tn-notice err';
        verdict.textContent = 'Warning — your local/private network address (' + privateAddrs.join(', ') + ') is visible through WebRTC. A VPN or stricter browser settings can hide it.';
      } else if (mdnsAddrs.length) {
        verdict.className = 'tn-notice ok';
        verdict.textContent = publicAddrs.length
          ? 'Protected — local IPs are hidden behind mDNS (.local); only your public IP' + (publicIp ? ' (' + publicIp + ')' : '') + ' appears, which any website can already see.'
          : 'Protected — your browser hides local IPs behind mDNS (.local) names' + publicNote + '. No private address was exposed.';
      } else if (publicAddrs.length) {
        verdict.className = 'tn-notice ok';
        verdict.textContent = 'No local-IP leak — only public IP address(es) (' + publicAddrs.join(', ') + ') were seen' + (publicIp ? ', matching your public IP ' + publicIp : '') + '. Websites can see your public IP anyway.';
      } else {
        verdict.className = 'tn-notice warn';
        verdict.textContent = 'Candidates were gathered but carried no readable address (for example, relay-only candidates).';
      }
      status.set('Done — ICE candidates gathered' + (publicIp ? '; public IP ' + publicIp : publicNote));
    };

    const btn = ui.button('Run WebRTC test', run, 'primary', { 'data-testid': 'start-webrtc' });
    mount.append(
      h('div', { class: 'tn-field' }, h('span', { class: 'tn-field-label', text: 'ICE candidates' }), list),
      verdict,
      ui.actions(btn),
      status.el,
      ui.notice('WebRTC can reveal local network addresses to websites unless the browser hides them. Modern browsers replace local IPs with random mDNS .local names. This test contacts STUN servers stun.cloudflare.com:3478 and stun.l.google.com:19302 and looks up your public IP at api.ipify.org; nothing else is requested.', 'info')
    );
    run();
  });

  /* ============================ DNS Lookup ============================ */
  registerEngine('dnsLookup', (mount) => {
    const TYPES = [
      ['A', 'A — IPv4 address'], ['AAAA', 'AAAA — IPv6 address'], ['MX', 'MX — mail servers'], ['TXT', 'TXT — text records'],
      ['NS', 'NS — nameservers'], ['CNAME', 'CNAME — alias'], ['SOA', 'SOA — start of authority'], ['PTR', 'PTR — reverse lookup']
    ];
    const TYPE_NAMES = { 1: 'A', 2: 'NS', 5: 'CNAME', 6: 'SOA', 12: 'PTR', 15: 'MX', 16: 'TXT', 28: 'AAAA', 33: 'SRV', 46: 'RRSIG', 48: 'DNSKEY', 64: 'SVCB', 65: 'HTTPS', 257: 'CAA' };
    const STATUS_CODES = { 0: 'NOERROR', 1: 'FORMERR', 2: 'SERVFAIL', 3: 'NXDOMAIN', 4: 'NOTIMP', 5: 'REFUSED' };
    const input = ui.input({ value: 'example.com', placeholder: 'example.com', 'data-testid': 'dns-domain' });
    const typeSel = ui.select(TYPES, { 'data-testid': 'dns-type' });
    const status = statusLine('dns-status');
    const tbody = h('tbody');
    const table = h('div', { class: 'tn-table-wrap' },
      h('table', { class: 'tn-table' },
        h('thead', {}, h('tr', {}, ['Name', 'Type', 'TTL', 'Data'].map((c) => h('th', { text: c })))),
        tbody));
    const empty = h('p', { class: 'tn-hint', text: '' });
    let runId = 0;

    const run = async () => {
      const my = ++runId;
      const domain = normalizeDomain(input.value);
      const type = typeSel.value;
      tbody.replaceChildren();
      empty.textContent = '';
      if (!isValidDomain(domain)) {
        status.set('Error — enter a valid domain name such as example.com.', 'error');
        return;
      }
      input.value = domain;
      status.set('Running — querying DNS over HTTPS for ' + domain + ' ' + type + '…');
      const providers = [
        { name: 'Google DNS', url: 'https://dns.google/resolve?name=' + encodeURIComponent(domain) + '&type=' + encodeURIComponent(type), headers: {} },
        { name: 'Cloudflare DNS', url: 'https://cloudflare-dns.com/dns-query?name=' + encodeURIComponent(domain) + '&type=' + encodeURIComponent(type), headers: { accept: 'application/dns-json' } }
      ];
      const errors = [];
      for (const p of providers) {
        if (my !== runId) return;
        try {
          const res = await fetchTimed(p.url, { cache: 'no-store', headers: p.headers }, 7000);
          if (!res.ok) throw new Error('HTTP ' + res.status);
          const data = await res.json();
          if (!data || typeof data.Status !== 'number') throw new Error('unexpected response');
          if (my !== runId) return;
          const answers = Array.isArray(data.Answer) ? data.Answer : [];
          const statusName = STATUS_CODES[data.Status] || ('status ' + data.Status);
          if (answers.length) {
            tbody.append(...answers.map((a) => {
              const tr = h('tr', { 'data-testid': 'dns-row' },
                h('td', { text: a.name || domain }),
                h('td', { text: TYPE_NAMES[a.type] || String(a.type) }),
                h('td', { text: String(a.TTL == null ? '—' : a.TTL) }),
                h('td', { text: String(a.data == null ? '' : a.data) }));
              return tr;
            }));
          }
          if (data.Status === 3) {
            empty.textContent = 'NXDOMAIN — the domain does not exist.';
            status.set('Done — NXDOMAIN (domain not found) via ' + p.name);
          } else if (!answers.length) {
            empty.textContent = 'No ' + type + ' records were returned for this name (' + statusName + ').';
            status.set('Done — ' + statusName + ', no records via ' + p.name);
          } else {
            status.set('Done — ' + answers.length + ' record' + (answers.length === 1 ? '' : 's') + ' via ' + p.name);
          }
          return;
        } catch (err) {
          errors.push(p.name + ': ' + (err && err.name === 'AbortError' ? 'timed out' : (err && err.message) || 'network error'));
        }
      }
      if (my !== runId) return;
      status.set('Error — DNS lookup failed. ' + errors.join('; ') + '. Check the domain, your connection or a content blocker.', 'error');
    };

    const btn = ui.button('Look up DNS', run, 'primary', { 'data-testid': 'dns-run' });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); run(); } });
    mount.append(
      ui.row(ui.field('Domain name', input), ui.field('Record type', typeSel)),
      ui.actions(btn),
      status.el,
      table,
      empty,
      ui.notice('Queries use DNS-over-HTTPS (Google Public DNS, then Cloudflare as fallback) directly from your browser. Only the domain name and record type you enter are sent to the resolver.', 'info')
    );
    status.set('Ready — enter a domain and press Look up DNS');
  });

  /* ============================ WHOIS Lookup ============================ */
  registerEngine('whoisLookup', (mount) => {
    const input = ui.input({ value: 'example.com', placeholder: 'example.com', 'data-testid': 'whois-domain' });
    const status = statusLine('whois-status');
    const out = h('div', { class: 'tn-whois-results', 'data-testid': 'whois-results' });
    let runId = 0;

    const vcardName = (entity) => {
      try {
        const v = entity.vcardArray && entity.vcardArray[1];
        if (!Array.isArray(v)) return '';
        const fn = v.find((row) => row && row[0] === 'fn');
        return fn && fn[3] ? String(fn[3]) : '';
      } catch (e) { return ''; }
    };
    const vcardValues = (entity, key) => {
      const out = [];
      try {
        const v = entity.vcardArray && entity.vcardArray[1];
        if (!Array.isArray(v)) return out;
        for (const row of v) {
          if (!row || row[0] !== key) continue;
          let val = row[3];
          if (Array.isArray(val)) val = val.join(' ');
          if (val) out.push(String(val));
        }
      } catch (e) { /* ignore */ }
      return out;
    };

    const fetchRdap = async (domain) => {
      const tries = [{ name: 'rdap.org', url: 'https://rdap.org/domain/' + encodeURIComponent(domain) }];
      if (/\.(com|net)$/.test(domain)) tries.push({ name: 'Verisign RDAP', url: 'https://rdap.verisign.com/' + domain.split('.').pop() + '/v1/domain/' + encodeURIComponent(domain) });
      const failures = [];
      for (const t of tries) {
        const res = await fetchTimed(t.url, { cache: 'no-store', headers: { accept: 'application/rdap+json, application/json' } }, 10000);
        if (res.status === 404) return { notFound: true, source: t.name, status: 404 };
        if (res.status === 429) return { rateLimited: true, source: t.name, status: 429 };
        if (!res.ok) { failures.push(t.name + ' HTTP ' + res.status); continue; }
        let data;
        try { data = await res.json(); } catch (e) { failures.push(t.name + ' returned non-JSON'); continue; }
        if (!data || typeof data !== 'object' || (!data.ldhName && !data.unicodeName && !data.events && !data.entities)) {
          failures.push(t.name + ' returned unexpected data');
          continue;
        }
        return { data, source: t.name };
      }
      return { failures };
    };

    const run = async () => {
      const my = ++runId;
      out.replaceChildren();
      const domain = normalizeDomain(input.value);
      if (!isValidDomain(domain)) {
        status.set('Error — enter a valid domain name such as example.com.', 'error');
        return;
      }
      input.value = domain;
      status.set('Running — looking up registry data for ' + domain + '…');
      let result;
      try {
        result = await fetchRdap(domain);
      } catch (err) {
        if (my !== runId) return;
        status.set('Error — could not reach the RDAP service' + (err && err.name === 'AbortError' ? ' (timed out)' : ': ' + ((err && err.message) || 'network error')) + '. Check your connection and try again.', 'error');
        return;
      }
      if (my !== runId) return;
      if (result.notFound) {
        status.set('Error — no RDAP record found for ' + domain + ' (HTTP 404). The TLD may not publish RDAP data.', 'error');
        return;
      }
      if (result.rateLimited) {
        status.set('Error — the RDAP service rate-limited this request (HTTP 429). Wait a minute and try again.', 'error');
        return;
      }
      if (!result.data) {
        status.set('Error — RDAP lookup failed' + (result.failures && result.failures.length ? ': ' + result.failures.join('; ') : '') + '.', 'error');
        return;
      }
      const d = result.data;
      const rows = [];
      const add = (label, value) => { if (value !== null && value !== undefined && String(value).trim() !== '') rows.push(label + ': ' + String(value)); };
      add('Domain', d.ldhName || d.unicodeName || domain);
      if (Array.isArray(d.status) && d.status.length) add('Status', d.status.join(', '));
      const entityByRole = (role) => (Array.isArray(d.entities) ? d.entities : []).find((e) => Array.isArray(e.roles) && e.roles.includes(role));
      const registrar = entityByRole('registrar');
      if (registrar) {
        add('Registrar', vcardName(registrar) || registrar.handle || '');
        const iana = (Array.isArray(registrar.publicIds) ? registrar.publicIds : []).find((p) => /IANA/i.test((p.type || '') + ' ' + (p.identifier || '')));
        if (iana) add('Registrar IANA ID', iana.identifier);
      }
      const events = Array.isArray(d.events) ? d.events : [];
      const eventDate = (names) => {
        const e = events.find((x) => names.includes(String(x.eventAction || '').toLowerCase()));
        return e ? e.eventDate : '';
      };
      add('Registered', eventDate(['registration']));
      add('Expires', eventDate(['expiration']));
      add('Last changed', eventDate(['last changed', 'last update of rdap database']));
      const ns = (Array.isArray(d.nameservers) ? d.nameservers : []).map((n) => n.ldhName || n.unicodeName).filter(Boolean);
      if (ns.length) add('Nameservers', ns.join(', '));
      if (d.secureDNS && typeof d.secureDNS.delegationSigned === 'boolean') add('DNSSEC', d.secureDNS.delegationSigned ? 'Signed' : 'Unsigned');
      const abuse = (Array.isArray(d.entities) ? d.entities : []).find((e) => Array.isArray(e.roles) && e.roles.includes('abuse'));
      if (abuse) {
        const emails = vcardValues(abuse, 'email');
        const tels = vcardValues(abuse, 'tel');
        if (emails.length) add('Abuse email', emails.join(', '));
        if (tels.length) add('Abuse phone', tels.join(', '));
      }
      if (!rows.length) {
        status.set('Done — RDAP answered, but it contained no displayable fields.', 'ok');
      } else {
        out.replaceChildren(...rows.map((line) => h('div', { class: 'tn-whois-row', text: line })));
        status.set('Done — registry data from ' + result.source);
      }
    };

    const btn = ui.button('Look up WHOIS', run, 'primary', { 'data-testid': 'whois-run' });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); run(); } });
    mount.append(
      ui.field('Domain name', input),
      ui.actions(btn),
      status.el,
      out,
      ui.notice('WHOIS runs on RDAP, the modern structured replacement for WHOIS. Only domains whose TLD publishes RDAP work (all generic TLDs and most country TLDs). The results are public registry data — registrant contact details are usually redacted for privacy.', 'info')
    );
    status.set('Ready — enter a domain and press Look up WHOIS');
  });

  /* ============================ HTTP Header Checker ============================ */
  registerEngine('httpHeaders', (mount) => {
    const input = ui.input({ value: 'https://example.com', placeholder: 'https://example.com', 'data-testid': 'headers-url' });
    const status = statusLine('headers-status');
    const out = h('div', { class: 'tn-headers-results', 'data-testid': 'headers-results' });
    let runId = 0;

    const renderLines = (lines) => out.replaceChildren(...lines.map((l) => h('div', { class: 'tn-header-row', text: l })));

    const normalizeUrl = (raw) => {
      let s = String(raw || '').trim();
      if (!s) return '';
      if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) s = 'https://' + s;
      try {
        const u = new URL(s);
        if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
        return u.href;
      } catch (e) { return ''; }
    };

    const run = async () => {
      const my = ++runId;
      const url = normalizeUrl(input.value);
      out.replaceChildren();
      if (!url) {
        status.set('Error — enter a valid http:// or https:// URL.', 'error');
        return;
      }
      input.value = url;
      status.set('Running — requesting ' + url + '…');
      const t0 = performance.now();
      let res;
      try {
        res = await fetchTimed(url, { method: 'GET', redirect: 'follow', cache: 'no-store' }, 10000);
      } catch (err) {
        if (my !== runId) return;
        if (err && err.name === 'AbortError') {
          status.set('Error — the request to ' + url + ' timed out after 10 seconds.', 'error');
          return;
        }
        // Likely CORS-blocked or unreachable: try an opaque no-cors request to test reachability.
        try {
          const t1 = performance.now();
          await fetchTimed(url, { method: 'GET', mode: 'no-cors', redirect: 'follow', cache: 'no-store' }, 10000);
          if (my !== runId) return;
          const ms = Math.round(performance.now() - t1);
          renderLines([
            'Reachable: yes (opaque response)',
            'URL: ' + url,
            'Elapsed: ' + ms + ' ms',
            'Note: the browser blocked reading the response because of CORS, so status code and headers are not available.'
          ]);
          status.set('Done — reachable, but response headers are hidden by CORS');
          return;
        } catch (err2) {
          if (my !== runId) return;
          status.set('Error — could not reach ' + url + (err2 && err2.name === 'AbortError' ? ' (timed out).' : '. The host may be down, block cross-origin requests, or not exist.'), 'error');
          return;
        }
      }
      if (my !== runId) return;
      const ms = Math.round(performance.now() - t0);
      const lines = [];
      lines.push('Status: ' + res.status + (res.statusText ? ' ' + res.statusText : ''));
      lines.push('Final URL: ' + res.url);
      if (res.redirected) lines.push('Redirected: yes — the request followed one or more redirects to the final URL');
      lines.push('Elapsed: ' + ms + ' ms');
      lines.push('Response type: ' + res.type);
      const headers = [];
      res.headers.forEach((value, name) => headers.push(name + ': ' + value));
      headers.sort();
      lines.push('Readable headers: ' + headers.length);
      lines.push(...headers);
      if (!headers.length) {
        lines.push('Note: the server did not expose any readable headers to JavaScript (CORS).');
      } else {
        lines.push('Note: browsers can only read CORS-safelisted headers unless the server sends Access-Control-Expose-Headers.');
      }
      renderLines(lines);
      status.set('Done — ' + res.status + ' ' + (res.statusText || 'response') + ' in ' + ms + ' ms');
    };

    const btn = ui.button('Check headers', run, 'primary', { 'data-testid': 'headers-run' });
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); run(); } });
    mount.append(
      ui.field('Page URL', input),
      ui.actions(btn),
      status.el,
      out,
      ui.notice('A browser is not curl: cross-origin servers only expose a few “simple” headers (like Content-Type and Date) unless they send Access-Control-Expose-Headers. If the server blocks CORS entirely, this tool can only confirm reachability and timing.', 'info')
    );
    status.set('Ready — enter a URL and press Check headers');
  });

  /* ============================ Port Checker ============================ */
  registerEngine('portChecker', (mount) => {
    const hostInput = ui.input({ value: '', placeholder: 'example.com', 'data-testid': 'port-host' });
    const portInput = ui.input({ type: 'number', value: '443', min: 1, max: 65535, 'data-testid': 'port-number' });
    const status = statusLine('port-status');
    const result = h('div', { class: 'tn-notice', 'data-testid': 'port-result', 'data-state': 'unknown', text: 'No test run yet. Enter a host and port, then press Check port.' });
    let runId = 0;

    const run = async () => {
      const my = ++runId;
      let host = String(hostInput.value || '').trim().replace(/^[a-z][a-z0-9+.-]*:\/\//i, '').split(/[/?#]/)[0];
      const port = parseInt(portInput.value, 10);
      if (!host) {
        status.set('Error — enter a host name or IP address.', 'error');
        return;
      }
      if (!Number.isInteger(port) || port < 1 || port > 65535) {
        status.set('Error — enter a port number between 1 and 65535.', 'error');
        return;
      }
      hostInput.value = host;
      portInput.value = String(port);
      const scheme = (port === 80 || port === 8080) ? 'http' : 'https';
      const url = scheme + '://' + host + ':' + port + '/';
      result.dataset.state = 'unknown';
      result.className = 'tn-notice';
      result.textContent = 'Testing HTTP reachability of ' + host + ':' + port + '…';
      status.set('Running — testing ' + host + ':' + port + '…');
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 6000);
      try {
        await fetch(url, { mode: 'no-cors', cache: 'no-store', redirect: 'follow', signal: ctrl.signal });
        if (my !== runId) return;
        result.dataset.state = 'open';
        result.className = 'tn-notice ok';
        result.textContent = 'Open / reachable — ' + host + ':' + port + ' answered an HTTP(' + scheme + ') request. It is a web service or a filter that responded.';
        status.set('Done — ' + host + ':' + port + ' is open (HTTP reachable)');
      } catch (err) {
        if (my !== runId) return;
        result.dataset.state = 'unknown';
        result.className = 'tn-notice warn';
        result.textContent = 'Unknown — ' + host + ':' + port + (err && err.name === 'AbortError' ? ' did not answer within 6 seconds' : ' did not answer an HTTP request') + '. The port could be closed, filtered by a firewall, or running a non-HTTP service (for example SSH, SMTP or MySQL) that a browser cannot speak to.';
        status.set('Done — could not confirm ' + host + ':' + port + ' (unknown)');
      } finally {
        clearTimeout(timer);
      }
    };

    const btn = ui.button('Check port', run, 'primary', { 'data-testid': 'port-run' });
    portInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); run(); } });
    mount.append(
      ui.row(ui.field('Host name or IP', hostInput, 'For example example.com or 1.1.1.1'), ui.field('Port', portInput, 'Default 443 (HTTPS)')),
      ui.actions(btn),
      status.el,
      result,
      ui.notice('Warning: browsers cannot open raw TCP sockets. This is an HTTP reachability test, not a TCP connect scan — a non-HTTP port such as 22, 25 or 3306 cannot be reliably checked from a web page, and “unknown” does not prove the port is closed.', 'info')
    );
    status.set('Ready — enter a host and port');
  });
})();
