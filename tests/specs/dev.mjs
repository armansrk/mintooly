import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import crypto from 'node:crypto';

const B32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
function base32Decode(secret) {
  let bits = 0, value = 0;
  const out = [];
  for (const ch of secret.toUpperCase().replace(/[^A-Z2-7]/g, '')) {
    value = (value << 5) | B32_ALPHABET.indexOf(ch);
    bits += 5;
    if (bits >= 8) { out.push((value >>> (bits - 8)) & 255); bits -= 8; }
  }
  return Buffer.from(out);
}
function totp(secret, count, digits = 6, algo = 'sha1') {
  const buf = Buffer.alloc(8);
  buf.writeBigUInt64BE(BigInt(count));
  const mac = crypto.createHmac(algo, base32Decode(secret)).update(buf).digest();
  const off = mac[mac.length - 1] & 0x0f;
  const bin = ((mac[off] & 0x7f) << 24) | (mac[off + 1] << 16) | (mac[off + 2] << 8) | mac[off + 3];
  return String(bin % 10 ** digits).padStart(digits, '0');
}

const IN = '#tool-mount textarea.tn-input:not(.tn-output)';
const OUT = '#tool-mount textarea.tn-output';
const DOWNLOAD = '#tool-mount button:has-text("Download")';

async function fillText(page, value) {
  await page.locator(IN).first().fill(value);
}

async function output(page, index = 0) {
  return page.locator(OUT).nth(index).inputValue();
}

async function waitOutput(page, expected, index = 0) {
  await page.waitForFunction(
    ([sel, i, exp]) => {
      const el = document.querySelectorAll(sel)[i];
      return !!el && el.value === exp;
    },
    [OUT, index, expected],
    { timeout: 5000 }
  );
  assert.equal(await output(page, index), expected);
}

async function badge(page, selector = '#tool-mount .tn-badge') {
  return (await page.locator(selector).first().textContent()).trim();
}

async function downloadOutput(page) {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator(DOWNLOAD).first().click(),
  ]);
  return { download, text: await readFile(await download.path(), 'utf8') };
}

async function stat(page, label) {
  const card = page.locator('#tool-mount .tn-stat').filter({
    has: page.locator('span', { hasText: new RegExp(`^${label.replace(/[()]/g, '\\$&')}$`) }),
  });
  assert.equal(await card.count(), 1, `one stat card labelled "${label}"`);
  return (await card.locator('strong').textContent()).trim();
}

async function tableRows(page, tableIndex = 0, headers = false) {
  const table = page.locator('#tool-mount .tn-table').nth(tableIndex);
  return table.locator('tbody tr').evaluateAll((trs, withHeaders) =>
    trs.map((tr) => Array.from(tr.querySelectorAll(withHeaders ? 'th,td' : 'td')).map((c) => c.textContent)),
    headers
  );
}

async function setColor(locator, value) {
  await locator.evaluate((el, v) => {
    el.value = v;
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }, value);
}

const encodeTest = (input, expected) => async (page) => {
  await fillText(page, input);
  assert.equal(await output(page), expected);
};

const hashTest = (input, expected) => async (page) => {
  await fillText(page, input);
  await waitOutput(page, expected);
};

export default {
  /* ---------------- jsonTool ---------------- */
  'json-formatter': async (page) => {
    const input = '{"b":1,"a":[1,2,{"c":true}]}';
    await fillText(page, input);
    assert.equal(await output(page), JSON.stringify(JSON.parse(input), null, 2));
    assert.equal(await output(page), '{\n  "b": 1,\n  "a": [\n    1,\n    2,\n    {\n      "c": true\n    }\n  ]\n}');
    assert.equal(await badge(page), 'Valid JSON ✓');

    await page.locator('#tool-mount select.tn-select').selectOption('4');
    assert.equal(await output(page), '{\n    "b": 1,\n    "a": [\n        1,\n        2,\n        {\n            "c": true\n        }\n    ]\n}');
    await page.locator('#tool-mount select.tn-select').selectOption('0');
    assert.equal(await output(page), '{"b":1,"a":[1,2,{"c":true}]}');
    await page.locator('#tool-mount select.tn-select').selectOption('tab');
    assert.equal(await output(page), '{\n\t"b": 1,\n\t"a": [\n\t\t1,\n\t\t2,\n\t\t{\n\t\t\t"c": true\n\t\t}\n\t]\n}');

    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'data.json');
    assert.equal(text, await output(page));

    await fillText(page, '{"b":1,');
    assert.ok((await badge(page)).startsWith('Invalid JSON:'), 'invalid JSON is reported');
    assert.equal(await output(page), '');
    await fillText(page, '');
    assert.equal(await badge(page), 'Waiting for JSON…');
  },

  'json-minifier': async (page) => {
    await fillText(page, '{ "name": "ToolkitSmith", "tools": [ 1, 2, 3 ],\n  "nested": { "ok": true } }');
    assert.equal(await output(page), '{"name":"ToolkitSmith","tools":[1,2,3],"nested":{"ok":true}}');
    assert.equal(await badge(page), 'Valid JSON ✓');
    await fillText(page, '[ 1, 2,\n  3 ]');
    assert.equal(await output(page), '[1,2,3]');
    await fillText(page, '{"a": 1, "a": 2}');
    assert.equal(await output(page), '{"a":2}');
    await page.locator('#tool-mount button:has-text("Format")').click();
    assert.equal(await output(page), '{"a":2}');
  },

  'json-to-csv': async (page) => {
    await fillText(page, '[{"name":"Ada","age":30},{"name":"Alan","city":"Manchester"}]');
    assert.equal(await output(page), 'name,age,city\nAda,30,\nAlan,,Manchester');
    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'data.csv');
    assert.equal(text, 'name,age,city\nAda,30,\nAlan,,Manchester');

    await fillText(page, '[{"a":1,"o":{"x":1}},{"a":2,"o":"plain"}]');
    assert.equal(await output(page), 'a,o\n1,"{""x"":1}"\n2,plain');

    await fillText(page, '{"k":1,"v":"x"}');
    assert.equal(await output(page), 'k,v\n1,x');
  },

  /* ---------------- csvToJson ---------------- */
  'csv-to-json': async (page) => {
    await fillText(page, 'name,age,city\nAda,36,London\nAlan,41,Manchester');
    let parsed = JSON.parse(await output(page));
    assert.deepEqual(parsed, [
      { name: 'Ada', age: 36, city: 'London' },
      { name: 'Alan', age: 41, city: 'Manchester' },
    ]);
    assert.equal(await output(page), '[\n  {\n    "name": "Ada",\n    "age": 36,\n    "city": "London"\n  },\n  {\n    "name": "Alan",\n    "age": 41,\n    "city": "Manchester"\n  }\n]');

    await fillText(page, 'name,note,active\nAda,"a, b",true\nAlan,"say ""hi""",false');
    parsed = JSON.parse(await output(page));
    assert.deepEqual(parsed, [
      { name: 'Ada', note: 'a, b', active: true },
      { name: 'Alan', note: 'say "hi"', active: false },
    ]);

    await page.locator('#tool-mount input[type=checkbox]').uncheck();
    await fillText(page, 'Ada,36\nAlan,41');
    assert.deepEqual(JSON.parse(await output(page)), [
      { col1: 'Ada', col2: 36 },
      { col1: 'Alan', col2: 41 },
    ]);
    await fillText(page, '');
    assert.equal(await output(page), '');
  },

  'json-to-yaml': async (page) => {
    await fillText(page, '{"name":"Ada","tags":["a","b"],"meta":{"age":36,"ok":true,"nil":null},"empty":[],"obj":{}}');
    assert.equal(
      await output(page),
      'name: Ada\ntags:\n  - a\n  - b\nmeta:\n  age: 36\n  ok: true\n  nil: null\nempty: []\nobj: {}\n'
    );
    assert.equal(await badge(page), 'Valid JSON ✓');
    await fillText(page, '{"text":"a: b","num":"123","line":"x\\ny"}');
    assert.equal(await output(page), 'text: "a: b"\nnum: "123"\nline: "x\\ny"\n');
    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'data.yaml');
    assert.equal(text, await output(page));
    await fillText(page, '{"a":');
    assert.ok((await badge(page)).startsWith('Invalid JSON:'), 'invalid JSON is reported');
    assert.equal(await output(page), '');
    await fillText(page, '');
    assert.equal(await badge(page), 'Waiting for JSON…');
  },

  'yaml-to-json': async (page) => {
    await fillText(page, '# config\nname: Ada\ntags:\n  - a\n  - b\nmeta:\n  age: 36\n  ok: true\n  nil: null\nflow: [1, "two", {x: 1}]\n');
    assert.deepEqual(JSON.parse(await output(page)), {
      name: 'Ada',
      tags: ['a', 'b'],
      meta: { age: 36, ok: true, nil: null },
      flow: [1, 'two', { x: 1 }],
    });
    assert.equal(await badge(page), 'Valid YAML ✓');
    await fillText(page, 'list: [1, 2\n');
    assert.ok((await badge(page)).startsWith('Invalid YAML: Line 1:'), 'malformed YAML reports a line');
    assert.equal(await output(page), '');
    await fillText(page, '');
    assert.equal(await badge(page), 'Waiting for YAML…');
  },

  /* ---------------- xmlFormat ---------------- */
  'xml-formatter': async (page) => {
    await fillText(page, '<root><item id="1">Hello</item></root>');
    assert.equal(await output(page), '<root>\n  <item id="1">Hello</item>\n</root>');
    await fillText(page, '<a><b><c>x</c></b></a>');
    assert.equal(await output(page), '<a>\n  <b>\n    <c>x</c>\n  </b>\n</a>');
    await fillText(page, '  <root>  <a/>  </root>  ');
    assert.equal(await output(page), '<root>\n  <a/>\n</root>');
    await fillText(page, '');
    assert.equal(await output(page), '');
  },

  /* ---------------- minify ---------------- */
  'html-minifier': async (page) => {
    const input = '<!-- note -->\n<div class="a">\n  <p>Hello   world</p>\n</div>\n';
    await fillText(page, input);
    assert.equal(await output(page), '<div class="a"><p>Hello world</p></div>');
    assert.equal(await badge(page), '60 → 39 bytes (35% smaller)');
    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'min.html');
    assert.equal(text, '<div class="a"><p>Hello world</p></div>');
  },

  'css-minifier': async (page) => {
    const input = '/* main */\nbody {\n  color: red;\n  margin: 0px 10px;\n}\n';
    await fillText(page, input);
    assert.equal(await output(page), 'body{color:red;margin:0px 10px}');
    assert.equal(await badge(page), '54 → 31 bytes (43% smaller)');
    await fillText(page, 'h1 { color: blue; }\n.a > .b { padding: 1px 2px; }');
    assert.equal(await output(page), 'h1{color:blue}.a>.b{padding:1px 2px}');
    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'min.css');
    assert.equal(text, 'h1{color:blue}.a>.b{padding:1px 2px}');
  },

  'js-minifier': async (page) => {
    const input = '// sum\nfunction add(a, b) {\n  /* inline */\n  return a + b;\n}';
    await fillText(page, input);
    assert.equal(await output(page), '// sum\nfunction add(a, b) {\nreturn a + b;\n}');
    assert.equal(await badge(page), '60 → 43 bytes (28% smaller)');
    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'min.js');
    assert.equal(text, '// sum\nfunction add(a, b) {\nreturn a + b;\n}');
  },

  /* ---------------- encode ---------------- */
  'base64-encoder': async (page) => {
    await fillText(page, 'Hello, World!');
    assert.equal(await output(page), 'SGVsbG8sIFdvcmxkIQ==');
    await fillText(page, 'héllo');
    assert.equal(await output(page), 'aMOpbGxv');
    await fillText(page, '');
    assert.equal(await output(page), '');
    await fillText(page, 'Hello, World!');
    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'output.txt');
    assert.equal(text, 'SGVsbG8sIFdvcmxkIQ==');
  },

  'base64-decoder': async (page) => {
    await fillText(page, 'SGVsbG8sIFdvcmxkIQ==');
    assert.equal(await output(page), 'Hello, World!');
    await fillText(page, 'aMOpbGxv');
    assert.equal(await output(page), 'héllo');
    await fillText(page, '!!!not base64!!!');
    assert.ok((await output(page)).startsWith('Unable to decode this input:'), 'invalid base64 reports an error');
  },

  'url-encoder': encodeTest('hello world & more/less?x=1#h', 'hello%20world%20%26%20more%2Fless%3Fx%3D1%23h'),

  'url-decoder': async (page) => {
    await fillText(page, 'hello%20world%20%26+more');
    assert.equal(await output(page), 'hello world & more');
    await fillText(page, 'https%3A%2F%2Fexample.com%2Fa%3Fb%3D1');
    assert.equal(await output(page), 'https://example.com/a?b=1');
    await fillText(page, '%E0%A4%A');
    assert.ok((await output(page)).startsWith('Unable to decode this input:'), 'malformed escape reports an error');
  },

  'html-escape': encodeTest(
    '<a href="x">Tom & Jerry\'s</a>',
    '&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;'
  ),

  'html-unescape': async (page) => {
    await fillText(page, '&lt;b&gt;Tom &amp; Jerry&lt;/b&gt; &quot;x&quot;');
    assert.equal(await output(page), '<b>Tom & Jerry</b> "x"');
    await fillText(page, '5 &gt; 3 &amp;&amp; &#39;ok&#39;');
    assert.equal(await output(page), "5 > 3 && 'ok'");
  },

  'hex-encoder': async (page) => {
    await fillText(page, 'AB');
    assert.equal(await output(page), '4142');
    await fillText(page, 'é');
    assert.equal(await output(page), 'c3a9');
    await fillText(page, '');
    assert.equal(await output(page), '');
  },

  'hex-decoder': async (page) => {
    await fillText(page, '48 65 6c 6c 6f');
    assert.equal(await output(page), 'Hello');
    await fillText(page, '48656C6C6F');
    assert.equal(await output(page), 'Hello');
    await fillText(page, 'c3a9');
    assert.equal(await output(page), 'é');
  },

  'binary-encoder': async (page) => {
    await fillText(page, 'Hi');
    assert.equal(await output(page), '01001000 01101001');
    await fillText(page, 'A');
    assert.equal(await output(page), '01000001');
    await fillText(page, '');
    assert.equal(await output(page), '');
  },

  'binary-decoder': async (page) => {
    await fillText(page, '01001000 01101001');
    assert.equal(await output(page), 'Hi');
    await fillText(page, '0100100001101001');
    assert.equal(await output(page), 'Hi');
  },

  'rot13-converter': async (page) => {
    await fillText(page, 'Hello, World!');
    assert.equal(await output(page), 'Uryyb, Jbeyq!');
    await fillText(page, 'Uryyb, Jbeyq!');
    assert.equal(await output(page), 'Hello, World!');
    await fillText(page, 'abc XYZ 123');
    assert.equal(await output(page), 'nop KLM 123');
  },

  'caesar-cipher': async (page) => {
    const shift = page.locator('#tool-mount label.tn-field:has-text("Shift") input');
    await fillText(page, 'hello');
    assert.equal(await output(page), 'khoor');
    await shift.fill('13');
    assert.equal(await output(page), 'uryyb');
    await shift.fill('-1');
    assert.equal(await output(page), 'gdkkn');
    await shift.fill('1');
    await fillText(page, 'ABC xyz 123');
    assert.equal(await output(page), 'BCD yza 123');
    await shift.fill('27');
    await fillText(page, 'abc');
    assert.equal(await output(page), 'bcd');
  },

  'morse-code-converter': async (page) => {
    const select = page.locator('#tool-mount select.tn-select');
    await fillText(page, 'SOS');
    assert.equal(await output(page), '... --- ...');
    await fillText(page, 'HELLO WORLD');
    assert.equal(await output(page), '.... . .-.. .-.. ---   .-- --- .-. .-.. -..');
    await select.selectOption('from');
    await fillText(page, '... --- ...');
    assert.equal(await output(page), 'SOS');
    await fillText(page, '.... .. / -- .');
    assert.equal(await output(page), 'HI ME');
    await fillText(page, '.... ..   -- .');
    assert.equal(await output(page), 'HI ME');
  },

  /* ---------------- hash ---------------- */
  'md5-generator': async (page) => {
    await fillText(page, 'hello');
    await waitOutput(page, '5d41402abc4b2a76b9719d911017c592');
    await fillText(page, 'The quick brown fox jumps over the lazy dog');
    await waitOutput(page, '9e107d9d372bb6826bd81d3542a419d6');
    await fillText(page, '');
    await waitOutput(page, 'd41d8cd98f00b204e9800998ecf8427e');
  },

  'sha1-generator': async (page) => {
    await fillText(page, 'hello');
    await waitOutput(page, 'aaf4c61ddcc5e8a2dabede0f3b482cd9aea9434d');
    await fillText(page, 'The quick brown fox jumps over the lazy dog');
    await waitOutput(page, '2fd4e1c67a2d28fced849ee1bb76e7391b93eb12');
    await fillText(page, '');
    await waitOutput(page, 'da39a3ee5e6b4b0d3255bfef95601890afd80709');
  },

  'sha256-generator': async (page) => {
    await fillText(page, 'hello');
    await waitOutput(page, '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824');
    await fillText(page, 'The quick brown fox jumps over the lazy dog');
    await waitOutput(page, 'd7a8fbb307d7809469ca9abcb0082e4f8d5651e46d3cdb762d02d0bf37c9e592');
    await fillText(page, '');
    await waitOutput(page, 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
  },

  'sha512-generator': async (page) => {
    await fillText(page, 'hello');
    await waitOutput(
      page,
      '9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca72323c3d99ba5c11d7c7acc6e14b8c5da0c4663475c2e5c3adef46f73bcdec043'
    );
    await fillText(page, '');
    await waitOutput(
      page,
      'cf83e1357eefb8bdf1542850d66d8007d620e4050b5715dc83f4a921d36ce9ce47d0d13c5d85f2b0ff8318d2877eec2f63b931bd47417a81a538327af927da3e'
    );
  },

  /* ---------------- regexTest ---------------- */
  'regex-tester': async (page) => {
    const pattern = page.locator('#tool-mount .tn-field:has-text("Pattern") input.tn-input');
    const flags = page.locator('#tool-mount .tn-field:has-text("Flags") input.tn-input');
    const replace = page.locator('#tool-mount .tn-field:has-text("Replace with") input.tn-input');
    const status = page.locator('#tool-mount .tn-badge');
    const marks = () => page.locator('#tool-mount .tn-regex-preview mark').evaluateAll((els) => els.map((el) => el.textContent));

    await fillText(page, 'Contact a@b.com and x@y.org today');
    assert.equal(await status.textContent(), '2 matches');
    assert.deepEqual(await marks(), ['a@b.com', 'x@y.org']);
    assert.deepEqual(await tableRows(page), [
      ['1', 'a@b.com', '8', '—'],
      ['2', 'x@y.org', '20', '—'],
    ]);

    await pattern.fill('(\\w+)@(\\w+)');
    await flags.fill('i');
    await replace.fill('[redacted]');
    await fillText(page, 'a@b c@d');
    assert.equal(await status.textContent(), '2 matches');
    assert.deepEqual(await tableRows(page), [
      ['1', 'a@b', '0', 'a, b'],
      ['2', 'c@d', '4', 'c, d'],
    ]);
    assert.equal((await page.locator('#tool-mount .tn-regex-replaced').textContent()).trim(), '[redacted] [redacted]');

    await flags.fill('');
    await replace.fill('');
    await fillText(page, 'xyz');
    assert.equal(await status.textContent(), '0 matches');
    assert.equal(await page.locator('#tool-mount .tn-table').count(), 0);

    await pattern.fill('(');
    assert.ok((await status.textContent()).startsWith('Invalid pattern:'), 'invalid pattern is reported');
    assert.equal(await page.locator('#tool-mount .tn-table').count(), 0);
  },

  /* ---------------- jwtDecode ---------------- */
  'jwt-decoder': async (page) => {
    const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.sig';
    const pre = page.locator('#tool-mount .tn-code-block pre');
    await page.locator('#tool-mount textarea.tn-input').fill(token);
    assert.equal(await pre.count(), 2);
    assert.equal(await pre.nth(0).textContent(), '{\n  "alg": "HS256",\n  "typ": "JWT"\n}');
    assert.equal(await pre.nth(1).textContent(), '{\n  "sub": "1234567890",\n  "name": "John Doe",\n  "admin": true,\n  "iat": 1516239022\n}');
    assert.equal(await page.locator('#tool-mount .tn-notice').count(), 0);

    const expired = 'eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiI0MiIsImV4cCI6MX0.sig';
    await page.locator('#tool-mount textarea.tn-input').fill(expired);
    assert.equal(await pre.count(), 2);
    assert.equal(await pre.nth(1).textContent(), '{\n  "sub": "42",\n  "exp": 1\n}');
    assert.ok((await page.locator('#tool-mount .tn-notice').textContent()).includes('this token has expired.'));

    await page.locator('#tool-mount textarea.tn-input').fill('abc.def');
    assert.ok((await page.locator('#tool-mount .tn-notice').textContent()).includes('Could not decode this token:'));
    await page.locator('#tool-mount textarea.tn-input').fill('not-a-token');
    assert.equal((await page.locator('#tool-mount .tn-empty').textContent()).trim(), 'Paste a JWT to see its header and payload.');
    await page.locator('#tool-mount textarea.tn-input').fill('');
    assert.equal((await page.locator('#tool-mount .tn-empty').textContent()).trim(), 'Paste a JWT to see its header and payload.');
  },

  /* ---------------- timestamp ---------------- */
  'unix-timestamp-converter': async (page) => {
    const tsInput = page.locator('#tool-mount .tn-row input.tn-input').nth(0);
    const dateInput = page.locator('#tool-mount .tn-row input[type=datetime-local]');
    const tsOut = () => output(page, 0);
    const dateOut = () => output(page, 1);

    await tsInput.fill('1767225600');
    const lines = (await tsOut()).split('\n');
    assert.equal(lines.length, 3);
    assert.ok(lines[0].startsWith('Local: ') && lines[0].length > 7, 'local line is populated');
    assert.equal(lines[1], 'UTC:   Thu, 01 Jan 2026 00:00:00 GMT');
    assert.equal(lines[2], 'ISO:   2026-01-01T00:00:00.000Z');

    await tsInput.fill('1767225600000');
    assert.equal((await tsOut()).split('\n')[2], 'ISO:   2026-01-01T00:00:00.000Z');

    await tsInput.fill('0');
    assert.equal((await tsOut()).split('\n')[2], 'ISO:   1970-01-01T00:00:00.000Z');

    await tsInput.fill('nope');
    assert.equal(await tsOut(), '');

    await dateInput.fill('2026-01-01T12:30');
    const tzOffsetMin = await page.evaluate(() => new Date('2026-01-01T12:30').getTimezoneOffset());
    const expected = Date.UTC(2026, 0, 1, 12, 30) / 1000 + tzOffsetMin * 60;
    assert.equal(await dateOut(), String(expected));

    await page.locator('#tool-mount button:has-text("Fill with current time")').click();
    const nowTs = Math.floor(Date.now() / 1000);
    const filled = Number(await tsInput.inputValue());
    assert.ok(Math.abs(filled - nowTs) < 10, `filled ${filled} is close to ${nowTs}`);
    assert.ok((await tsOut()).includes('UTC:'));
    const dateFilled = Number(await dateOut());
    assert.ok(Math.abs(dateFilled - filled) < 60, 'date output matches filled timestamp to the minute');
  },

  /* ---------------- colorConvert ---------------- */
  'color-converter': async (page) => {
    const text = page.locator('#tool-mount input.tn-input');
    assert.equal(await stat(page, 'HEX'), '#7c5cff');
    assert.equal(await stat(page, 'RGB'), 'rgb(124, 92, 255)');
    assert.equal(await stat(page, 'HSL'), 'hsl(252, 100%, 68%)');
    assert.equal(await stat(page, 'RGB values'), '124 · 92 · 255');

    await text.fill('rgb(255, 0, 0)');
    assert.equal(await stat(page, 'HEX'), '#ff0000');
    assert.equal(await stat(page, 'RGB'), 'rgb(255, 0, 0)');
    assert.equal(await stat(page, 'HSL'), 'hsl(0, 100%, 50%)');

    await text.fill('#0f0');
    assert.equal(await stat(page, 'HEX'), '#00ff00');
    assert.equal(await stat(page, 'RGB values'), '0 · 255 · 0');
    assert.equal(await stat(page, 'HSL'), 'hsl(120, 100%, 50%)');

    await text.fill('#123456');
    assert.equal(await stat(page, 'RGB'), 'rgb(18, 52, 86)');
    assert.equal(await stat(page, 'HSL'), 'hsl(210, 65%, 20%)');

    await text.fill('nope');
    assert.equal((await page.locator('#tool-mount .tn-empty').textContent()).trim(), 'Enter a valid HEX or RGB color.');
  },

  /* ---------------- contrast ---------------- */
  'contrast-checker': async (page) => {
    const colors = page.locator('#tool-mount input.tn-color-input');
    const ratio = page.locator('#tool-mount .tn-badge');
    const rows = () => tableRows(page);

    assert.equal((await ratio.textContent()).trim(), '19.22 : 1');
    assert.ok((await ratio.getAttribute('class')).includes('ok'));
    assert.deepEqual(await rows(), [
      ['AA normal text', '4.5 : 1', 'Pass'],
      ['AA large text', '3 : 1', 'Pass'],
      ['AAA normal text', '7 : 1', 'Pass'],
      ['AAA large text', '4.5 : 1', 'Pass'],
    ]);

    await setColor(colors.nth(0), '#777777');
    await setColor(colors.nth(1), '#ffffff');
    assert.equal((await ratio.textContent()).trim(), '4.48 : 1');
    assert.ok((await ratio.getAttribute('class')).includes('warn'));
    assert.deepEqual(await rows(), [
      ['AA normal text', '4.5 : 1', 'Fail'],
      ['AA large text', '3 : 1', 'Pass'],
      ['AAA normal text', '7 : 1', 'Fail'],
      ['AAA large text', '4.5 : 1', 'Fail'],
    ]);

    await setColor(colors.nth(0), '#ffffff');
    assert.equal((await ratio.textContent()).trim(), '1.00 : 1');
    assert.ok((await ratio.getAttribute('class')).includes('err'));
    assert.deepEqual(await rows(), [
      ['AA normal text', '4.5 : 1', 'Fail'],
      ['AA large text', '3 : 1', 'Fail'],
      ['AAA normal text', '7 : 1', 'Fail'],
      ['AAA large text', '4.5 : 1', 'Fail'],
    ]);

    await setColor(colors.nth(0), '#000000');
    assert.equal((await ratio.textContent()).trim(), '21.00 : 1');
  },

  /* ---------------- markdown ---------------- */
  'markdown-preview': async (page) => {
    await fillText(page, '# Title\n\nHello **bold** and *italic* and `code`.\n\n- one\n- two\n\n[link](https://example.com)');
    const expected =
      '<h1>Title</h1><p>Hello <strong>bold</strong> and <em>italic</em> and <code>code</code>.</p>' +
      '<ul><li>one</li><li>two</li></ul><p><a href="https://example.com" target="_blank" rel="noopener">link</a></p>';
    assert.equal(await output(page), expected);
    assert.equal(await page.locator('#tool-mount .tn-preview').innerHTML(), expected);
    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'markdown.html');
    assert.equal(text, expected);

    await fillText(page, '> quoted **text**\n\n---\n\n1. first\n2. second\n\n```\nconst x = 1 < 2;\n```');
    const expected2 =
      '<blockquote>quoted <strong>text</strong></blockquote><hr>' +
      '<ol><li>first</li><li>second</li></ol><pre><code>const x = 1 &lt; 2;\n</code></pre>';
    assert.equal(await output(page), expected2);
    assert.equal(await page.locator('#tool-mount .tn-preview').innerHTML(), expected2);

    await fillText(page, '<script>alert(1)</script> ~~gone~~');
    assert.equal(await output(page), '<p>&lt;script&gt;alert(1)&lt;/script&gt; <del>gone</del></p>');
  },

  /* ---------------- fileToBase64 ---------------- */
  'file-to-base64': async (page) => {
    const fileInput = page.locator('#tool-mount input[type=file]');
    await fileInput.setInputFiles({ name: 'hello.txt', mimeType: 'text/plain', buffer: Buffer.from('Hello') });
    await waitOutput(page, 'data:text/plain;base64,SGVsbG8=');
    assert.equal(await badge(page), 'hello.txt · 5 B');

    await fileInput.setInputFiles({ name: 'x.bin', mimeType: 'application/octet-stream', buffer: Buffer.from([0x89, 0x50, 0x4e, 0x47]) });
    await waitOutput(page, 'data:application/octet-stream;base64,iVBORw==');
    assert.equal(await badge(page), 'x.bin · 4 B');
  },

  /* ---------------- urlParse ---------------- */
  'url-parser': async (page) => {
    const input = page.locator('#tool-mount input.tn-input');
    assert.deepEqual(await tableRows(page, 0, true), [
      ['Protocol', 'https:'],
      ['Hostname', 'example.com'],
      ['Port', '(default)'],
      ['Path', '/path/page'],
      ['Hash', '#section'],
      ['Origin', 'https://example.com'],
    ]);
    assert.deepEqual(await tableRows(page, 1), [
      ['utm_source', 'test'],
      ['id', '5'],
    ]);

    await input.fill('https://example.com:8080/a/b?x=1&y=hello%20world#top');
    assert.deepEqual(await tableRows(page, 0, true), [
      ['Protocol', 'https:'],
      ['Hostname', 'example.com'],
      ['Port', '8080'],
      ['Path', '/a/b'],
      ['Hash', '#top'],
      ['Origin', 'https://example.com:8080'],
    ]);
    assert.deepEqual(await tableRows(page, 1), [
      ['x', '1'],
      ['y', 'hello world'],
    ]);

    await input.fill('http://example.org');
    assert.deepEqual(await tableRows(page, 0, true), [
      ['Protocol', 'http:'],
      ['Hostname', 'example.org'],
      ['Port', '(default)'],
      ['Path', '/'],
      ['Hash', '—'],
      ['Origin', 'http://example.org'],
    ]);
    assert.equal((await page.locator('#tool-mount .tn-empty').textContent()).trim(), 'No query parameters.');

    await input.fill('not a url');
    assert.equal(
      (await page.locator('#tool-mount .tn-empty').textContent()).trim(),
      'Enter a full URL including https:// to parse it.'
    );
  },

  /* ---------------- totp ---------------- */
  'totp-generator': async (page) => {
    const codeEl = page.locator('#tool-mount .tn-panel div').first();
    const meta = page.locator('#tool-mount .tn-panel .tn-hint').nth(1);
    const secret = page.locator('#tool-mount input.tn-input').first();
    const selects = page.locator('#tool-mount select.tn-select');

    await page.waitForFunction(() => /^\d{3} \d{3}$/.test(document.querySelector('#tool-mount .tn-panel div').textContent.trim()), null, { timeout: 6000 });
    const readCode = async () => (await codeEl.textContent()).trim().replace(/\s+/g, '');
    const matchesNow = (secretKey, digits, algo, step) => {
      const shown = Number(step);
      const count = Math.floor(Date.now() / 1000 / shown);
      const allowed = [count - 1, count, count + 1].map((c) => totp(secretKey, c, digits, algo));
      return allowed;
    };

    let allowed = matchesNow('JBSWY3DPEHPK3PXP', 6, 'sha1', 30);
    assert.ok(allowed.includes(await readCode()), `code matches RFC 6238 HMAC for the current 30s step (got ${await readCode()})`);
    assert.ok((await meta.textContent()).includes('SHA-1 · 30s period · 6 digits'));

    await selects.nth(1).selectOption('8');
    await page.waitForFunction(() => /^\d{4} \d{4}$/.test(document.querySelector('#tool-mount .tn-panel div').textContent.trim()), null, { timeout: 6000 });
    allowed = matchesNow('JBSWY3DPEHPK3PXP', 8, 'sha1', 30);
    assert.ok(allowed.includes(await readCode()), '8-digit code matches');

    await selects.nth(0).selectOption('SHA-256');
    await selects.nth(2).selectOption('60');
    await page.waitForTimeout(150);
    allowed = matchesNow('JBSWY3DPEHPK3PXP', 8, 'sha256', 60);
    assert.ok(allowed.includes(await readCode()), 'SHA-256 / 60s code matches');
    assert.ok((await meta.textContent()).includes('SHA-256 · 60s period · 8 digits'));

    await secret.fill('ABC');
    assert.equal((await codeEl.textContent()).trim(), '••• •••');
    assert.ok((await meta.textContent()).includes('Enter a Base32 secret'));

    await secret.fill('GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ');
    await page.waitForFunction(() => /^\d{4} \d{4}$/.test(document.querySelector('#tool-mount .tn-panel div').textContent.trim()), null, { timeout: 6000 });
    allowed = matchesNow('GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ', 8, 'sha256', 60);
    assert.ok(allowed.includes(await readCode()), 'new secret code matches');
  },

  /* ---------------- cronExplain ---------------- */
  'cron-expression-explainer': async (page) => {
    const input = page.locator('#tool-mount input.tn-input').first();
    const text = async () => output(page);

    let t = await text();
    assert.ok(t.startsWith('EXPRESSION: */15 * * * *\n'), 'echoes the expression');
    assert.ok(t.includes('Minute      : 00, 15, 30, 45'));
    assert.ok(t.includes('Hour        : 00 … 23 (24 values)'));
    assert.ok(t.includes('Day of month: every day'));
    assert.ok(t.includes('Day of week : every weekday'));
    assert.ok(t.includes('SUMMARY: Runs at minutes 00, 15, 30, 45 of every hour.'));
    assert.ok(t.includes('NEXT RUNS (in this device\'s timezone):'));
    assert.ok(/^\s+\d+\. \w{3} \d{4}-\d{2}-\d{2} \d{2}:\d{2}$/m.test(t), 'lists next run datetimes');

    await input.fill('30 8 * * 1-5');
    t = await text();
    assert.ok(t.includes('Minute      : 30'));
    assert.ok(t.includes('Hour        : 08'));
    assert.ok(t.includes('Day of week : Monday, Tuesday, Wednesday, Thursday, Friday'));
    assert.ok(t.includes('SUMMARY: Runs at minute 30 during hour 08. on Monday, Tuesday, Wednesday, Thursday, Friday.'));

    await input.fill('0 0 1 JAN *');
    t = await text();
    assert.ok(t.includes('Day of month: 1'));
    assert.ok(t.includes('Month       : Jan'));
    assert.ok(t.includes('Only in Jan.'));

    await input.fill('60 * * * *');
    assert.equal(await text(), 'Invalid cron expression: "60" is outside 0–59');

    await input.fill('1 2 3');
    assert.ok((await text()).startsWith('Cron expressions need exactly 5 fields'));
  },

  /* ---------------- iban ---------------- */
  'iban-validator': async (page) => {
    const input = page.locator('#tool-mount textarea');
    const rows = () => tableRows(page);
    await input.fill('GB82 WEST 1234 5698 7654 32\nDE89 3704 0044 0532 0130 00\nGB82 WEST 1234 5698 7654 31\nXX00 1234');
    assert.deepEqual(await rows(), [
      ['GB82 WEST 1234 5698 7654 32', '✅ Valid', 'GB · 22 characters'],
      ['DE89 3704 0044 0532 0130 00', '✅ Valid', 'DE · 22 characters'],
      ['GB82 WEST 1234 5698 7654 31', '❌ Invalid', 'Checksum failed (mod 97 ≠ 1)'],
      ['XX00 1234', '❌ Invalid', 'Country XX is not in the ISO 13616 IBAN registry'],
    ]);
    assert.equal((await page.locator('#tool-mount div.tn-table-wrap > p.tn-hint').textContent()).trim(), '2 of 4 valid');

    await input.fill('GB82 WEST 1234 5698');
    assert.equal((await rows())[0][2], 'GB IBANs have 22 characters, this one has 16');

    await input.fill('');
    assert.equal((await page.locator('#tool-mount .tn-empty').textContent()).trim(), 'Paste one IBAN per line.');
  },

  /* ---------------- vin ---------------- */
  'vin-validator': async (page) => {
    const input = page.locator('#tool-mount input.tn-input').first();
    const table = async () => Object.fromEntries(await page.locator('#tool-mount table.tn-table tbody tr').evaluateAll((trs) => trs.map((tr) => [tr.querySelector('th').textContent, tr.querySelector('td').textContent])));
    const notes = () => page.locator('#tool-mount ul.tn-hint li').allTextContents();

    let map = await table();
    assert.equal(map.VIN, '1HGCM82633A004352');
    assert.equal(map.Status, '✅ Valid');
    assert.equal(map['World manufacturer'], '1HG');
    assert.equal(map.Region, 'United States');
    assert.equal(map['Plant code'], 'A');
    assert.equal(map['Serial number'], '004352');
    assert.equal((await notes())[0], 'Check digit 3 is correct (ISO 3779, mod 11).');

    await input.fill('1HGCM82643A004352');
    map = await table();
    assert.ok(map.Status.startsWith('⚠️'), 'mismatched check digit is flagged');
    assert.ok((await notes())[0].includes('the 9th character should be 3, not 4'));

    await input.fill('1M8GDM9AXKP042788');
    assert.equal((await table()).Status, '✅ Valid');

    await input.fill('1HGCM82633A00435O');
    assert.ok((await notes())[0].includes('never contain the letters I, O or Q'));

    await input.fill('123');
    assert.ok((await notes())[0].includes('must be exactly 17 characters — this one has 3'));
  },

  /* ---------------- jsonToTs ---------------- */
  'json-to-typescript': async (page) => {
    const input = page.locator('#tool-mount textarea.tn-input').first();
    await input.fill('{"id":42,"name":"Ada","tags":["math"],"address":{"city":"London"}}');
    assert.equal(
      await output(page),
      'export interface Root {\n  id: number;\n  name: string;\n  tags: string[];\n  address: Address;\n}\n\n' +
        'export interface Address {\n  city: string;\n}\n'
    );

    await input.fill('[{"a":1},{"a":2,"b":"x"}]');
    assert.equal(
      await output(page),
      'export interface Root {\n  a: number;\n  b: string;\n}\n\nexport type RootList = Root[];\n'
    );

    await input.fill('{"items":[{"id":1},{"id":2}],"mixed":[1,"two"],"empty":[]}');
    const out = await output(page);
    assert.ok(out.includes('  items: ItemsItem[];'), `nested arrays of objects merge into one interface (got ${out})`);
    assert.ok(out.includes('  mixed: (number | string)[];'));
    assert.ok(out.includes('  empty: unknown[];'));
    assert.equal((out.match(/export interface ItemsItem /g) || []).length, 1, 'no duplicated interfaces');
    assert.ok(out.includes('export interface ItemsItem {\n  id: number;\n}'));

    await input.fill('{bad json');
    assert.ok((await output(page)).startsWith('Invalid JSON: '));
    await input.fill('');
    assert.equal(await output(page), 'Paste a JSON object or array to generate TypeScript interfaces.');
  },
};
