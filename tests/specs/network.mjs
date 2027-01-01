import assert from 'node:assert/strict';

const T = (page, id) => page.locator(`[data-testid="${id}"]`);
const CORS = { 'access-control-allow-origin': '*' };

const fulfillJson = (route, body, status = 200, headers = {}) => route.fulfill({
  status,
  contentType: 'application/json',
  headers: { ...CORS, ...headers },
  body: JSON.stringify(body),
});

const waitStatus = (page, id, pattern, timeout = 20000) => page.waitForFunction(
  ({ id, source, flags }) => {
    const el = document.querySelector(`[data-testid="${id}"]`);
    return !!el && new RegExp(source, flags).test((el.textContent || '').trim());
  },
  { id, source: pattern.source, flags: pattern.flags },
  { timeout },
);

const waitDone = (page, id, timeout = 20000) => waitStatus(page, id, /^(Done|Error)/, timeout);

export default {
  'internet-speed-test': async (page) => {
    await page.route('https://speed.cloudflare.com/**', (route) => {
      const url = route.request().url();
      if (url.includes('__up')) {
        return route.fulfill({ status: 200, headers: CORS, contentType: 'text/plain', body: 'ok' });
      }
      const body = url.includes('bytes=0') ? '' : 'x'.repeat(256 * 1024);
      return route.fulfill({ status: 200, headers: CORS, contentType: 'application/octet-stream', body });
    });

    await T(page, 'start-speed').click();
    await waitDone(page, 'status', 25000);

    assert.match((await T(page, 'status').textContent()).trim(), /^Done/);
    assert.match(await T(page, 'download-speed').textContent(), /Mbps/);
    assert.match(await T(page, 'upload-speed').textContent(), /Mbps/);
    assert.match(await T(page, 'latency').textContent(), /ms/);
  },

  'ping-test': async (page) => {
    await waitDone(page, 'status', 25000);

    for (const host of ['www.cloudflare.com', 'github.com', 'example.com', 'httpbin.org', 'www.google.com']) {
      await page.route(`https://${host}/**`, (route) => route.fulfill({ status: 200, headers: CORS, body: 'ok' }));
    }

    await T(page, 'start-ping').click();
    await waitDone(page, 'status', 25000);

    assert.match((await T(page, 'status').textContent()).trim(), /^Done/);
    const rows = T(page, 'ping-row');
    assert.equal(await rows.count(), 6);
    for (let i = 0; i < 6; i++) {
      const row = rows.nth(i);
      assert.equal(await row.getAttribute('data-status'), 'done', `row ${i} should be done`);
    }
    assert.match(await T(page, 'ping-avg').textContent(), /ms/);
    assert.match(await T(page, 'ping-jitter').textContent(), /ms/);
    assert.match(await T(page, 'ping-loss').textContent(), /%/);
  },

  'what-is-my-ip': async (page) => {
    await waitDone(page, 'status', 20000);

    await page.route('https://speed.cloudflare.com/meta', (route) => fulfillJson(route, {
      clientIp: '203.0.113.42', country: 'US', city: 'Los Angeles', asOrganization: 'Example ISP', colo: 'LAX',
    }));
    await T(page, 'refresh-ip').click();
    await waitDone(page, 'status', 20000);

    assert.match((await T(page, 'status').textContent()).trim(), /^Done.*Cloudflare/);
    assert.equal((await T(page, 'ip').textContent()).trim(), '203.0.113.42');
    assert.equal((await T(page, 'country').textContent()).trim(), 'US');
    assert.equal((await T(page, 'city').textContent()).trim(), 'Los Angeles');
    assert.equal((await T(page, 'isp').textContent()).trim(), 'Example ISP');

    // Fallback: Cloudflare and ipwho.is fail, ipify answers with IP only.
    await page.unroute('https://speed.cloudflare.com/meta');
    await page.route('https://speed.cloudflare.com/meta', (route) => route.fulfill({ status: 200, contentType: 'text/plain', body: 'not json' }));
    await page.route('https://ipwho.is/**', (route) => route.fulfill({ status: 200, contentType: 'text/plain', body: 'not json' }));
    await page.route('https://api.ipify.org/**', (route) => fulfillJson(route, { ip: '198.51.100.7' }));
    await T(page, 'refresh-ip').click();
    await waitDone(page, 'status', 20000);

    assert.match((await T(page, 'status').textContent()).trim(), /^Done.*ipify/);
    assert.equal((await T(page, 'ip').textContent()).trim(), '198.51.100.7');
    assert.equal((await T(page, 'country').textContent()).trim(), '—');
  },

  'webrtc-leak-test': async (page) => {
    await waitDone(page, 'webrtc-status', 20000);

    await page.route('https://api.ipify.org/**', (route) => fulfillJson(route, { ip: '203.0.113.42' }));
    await T(page, 'start-webrtc').click();
    await waitDone(page, 'webrtc-status', 20000);

    assert.ok(await T(page, 'webrtc-candidates').isVisible());
    const verdict = (await T(page, 'webrtc-verdict').textContent()).trim();
    assert.ok(verdict.length > 10, 'verdict should explain the result');
    assert.match((await T(page, 'webrtc-status').textContent()).trim(), /^Done/);
  },

  'dns-lookup': async (page) => {
    await page.route('https://dns.google/**', (route) => fulfillJson(route, {
      Status: 0,
      Answer: [
        { name: 'example.com.', type: 1, TTL: 300, data: '93.184.216.34' },
        { name: 'example.com.', type: 1, TTL: 300, data: '93.184.216.35' },
      ],
    }));

    await T(page, 'dns-domain').fill('https://Example.com/path?x=1');
    await T(page, 'dns-type').selectOption('A');
    await T(page, 'dns-run').click();
    await waitDone(page, 'dns-status');
    assert.ok(await T(page, 'dns-row').count() >= 2);
    const table = await T(page, 'dns-row').first().textContent();
    assert.match(table, /93\.184\.216\.34/);
    assert.match((await T(page, 'dns-status').textContent()).trim(), /^Done/);

    // NXDOMAIN
    await page.unroute('https://dns.google/**');
    await page.route('https://dns.google/**', (route) => fulfillJson(route, { Status: 3, Answer: [] }));
    await T(page, 'dns-domain').fill('does-not-exist.example');
    await T(page, 'dns-run').click();
    await waitDone(page, 'dns-status');
    assert.match((await T(page, 'dns-status').textContent()).trim(), /NXDOMAIN/);

    // Fallback to Cloudflare DNS when Google fails
    await page.unroute('https://dns.google/**');
    await page.route('https://dns.google/**', (route) => route.fulfill({ status: 200, contentType: 'text/plain', body: 'not json' }));
    await page.route('https://cloudflare-dns.com/**', (route) => fulfillJson(route, {
      Status: 0, Answer: [{ name: 'example.com.', type: 1, TTL: 60, data: '203.0.113.10' }],
    }));
    await T(page, 'dns-domain').fill('example.com');
    await T(page, 'dns-run').click();
    await waitDone(page, 'dns-status');
    assert.match((await T(page, 'dns-status').textContent()).trim(), /Cloudflare DNS/);
  },

  'whois-lookup': async (page) => {
    await page.route('https://rdap.org/**', (route) => fulfillJson(route, {
      ldhName: 'EXAMPLE.COM',
      status: ['client transfer prohibited', 'client delete prohibited'],
      events: [
        { eventAction: 'registration', eventDate: '1995-08-14T04:00:00Z' },
        { eventAction: 'expiration', eventDate: '2027-08-13T04:00:00Z' },
        { eventAction: 'last changed', eventDate: '2024-08-14T07:01:39Z' },
      ],
      nameservers: [{ ldhName: 'A.IANA-SERVERS.NET' }, { ldhName: 'B.IANA-SERVERS.NET' }],
      secureDNS: { delegationSigned: true },
      entities: [
        {
          roles: ['registrar'],
          vcardArray: ['vcard', [['fn', {}, 'text', 'Example Registrar, LLC']]],
          publicIds: [{ type: 'IANA Registrar ID', identifier: '376' }],
        },
        {
          roles: ['abuse'],
          vcardArray: ['vcard', [['fn', {}, 'text', 'Abuse Desk'], ['email', {}, 'text', 'abuse@example.com']]],
        },
      ],
    }));

    await T(page, 'whois-domain').fill('EXAMPLE.com');
    await T(page, 'whois-run').click();
    await waitDone(page, 'whois-status');
    assert.match((await T(page, 'whois-status').textContent()).trim(), /^Done/);
    const text = await T(page, 'whois-results').textContent();
    assert.match(text, /Domain: EXAMPLE\.COM/);
    assert.match(text, /Registrar: Example Registrar, LLC/);
    assert.match(text, /Registrar IANA ID: 376/);
    assert.match(text, /Registered: 1995-08-14/);
    assert.match(text, /Expires: 2027-08-13/);
    assert.match(text, /Nameservers: A\.IANA-SERVERS\.NET/);
    assert.match(text, /DNSSEC: Signed/);
    assert.match(text, /Abuse email: abuse@example\.com/);

    await T(page, 'whois-domain').fill('not a domain');
    await T(page, 'whois-run').click();
    await waitStatus(page, 'whois-status', /^Error/);
    assert.match((await T(page, 'whois-status').textContent()).trim(), /^Error.*valid domain/);
  },

  'http-header-checker': async (page) => {
    await page.route('https://headers.test/**', (route) => route.fulfill({
      status: 201,
      contentType: 'text/html; charset=utf-8',
      headers: {
        ...CORS,
        'access-control-expose-headers': 'x-custom, server',
        'x-custom': 'hello-header',
        'server': 'TestServer/1.0',
      },
      body: '<h1>ok</h1>',
    }));

    await T(page, 'headers-url').fill('headers.test/page');
    await T(page, 'headers-run').click();
    await waitDone(page, 'headers-status');
    assert.match((await T(page, 'headers-status').textContent()).trim(), /^Done/);
    const text = await T(page, 'headers-results').textContent();
    assert.match(text, /Status: 201/);
    assert.match(text, /x-custom: hello-header/);
    assert.match(text, /server: TestServer/);
    assert.match(text, /Elapsed: \d+ ms/);

  },

  'port-checker': async (page) => {
    await page.route('https://ports.test:8443/**', (route) => route.fulfill({ status: 200, headers: CORS, body: 'ok' }));
    await T(page, 'port-host').fill('ports.test');
    await T(page, 'port-number').fill('8443');
    await T(page, 'port-run').click();
    await waitDone(page, 'port-status');
    assert.equal(await T(page, 'port-result').getAttribute('data-state'), 'open');
    assert.match(await T(page, 'port-result').textContent(), /reachable/i);

    await page.route('https://slow.test:443/**', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 7000));
      try { await route.fulfill({ status: 200, headers: CORS, body: 'late' }); } catch (e) { /* request was aborted */ }
    });
    await T(page, 'port-host').fill('slow.test');
    await T(page, 'port-number').fill('443');
    await T(page, 'port-run').click();
    await waitStatus(page, 'port-status', /could not confirm/, 15000);
    assert.equal(await T(page, 'port-result').getAttribute('data-state'), 'unknown');
    assert.match(await T(page, 'port-result').textContent(), /could be closed/i);

    await T(page, 'port-host').fill('');
    await T(page, 'port-run').click();
    await waitStatus(page, 'port-status', /^Error/);
  },
};
