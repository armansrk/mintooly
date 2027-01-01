import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const IN = '#tool-mount textarea.tn-input:not(.tn-output)';
const OUT = '#tool-mount textarea.tn-output';

async function fillText(page, value) {
  await page.locator(IN).first().fill(value);
}

async function output(page) {
  return page.locator(OUT).first().inputValue();
}

async function stat(page, label) {
  const card = page.locator('#tool-mount .tn-stat').filter({
    has: page.locator('span', { hasText: new RegExp(`^${label.replace(/[()]/g, '\\$&')}$`) }),
  });
  assert.equal(await card.count(), 1, `one stat card labelled "${label}"`);
  return (await card.locator('strong').textContent()).trim();
}

async function downloadOutput(page) {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('#tool-mount button:has-text("Download")').first().click(),
  ]);
  return { download, text: await readFile(await download.path(), 'utf8') };
}

function transformTest(input, expected) {
  return async (page) => {
    await fillText(page, input);
    await page.locator('#tool-mount button:has-text("Transform")').click();
    assert.equal(await output(page), expected);
  };
}

const statsText = 'Hello world. This is a test.\n\nSecond paragraph here!';

export default {
  /* ---------------- textTransform ---------------- */
  'uppercase-converter': async (page) => {
    await fillText(page, 'Hello World 123');
    await page.locator('#tool-mount button:has-text("Transform")').click();
    assert.equal(await output(page), 'HELLO WORLD 123');
    const { download, text } = await downloadOutput(page);
    assert.equal(text, 'HELLO WORLD 123');
    assert.equal(download.suggestedFilename(), 'text.txt');
  },
  'lowercase-converter': transformTest('Hello WORLD Foo', 'hello world foo'),
  'title-case-converter': transformTest('hello WORLD foo BAR', 'Hello World Foo Bar'),
  'sentence-case-converter': transformTest('hello world. how are you? fine!', 'Hello world. How are you? Fine!'),
  'camel-case-converter': transformTest('Hello World example', 'helloWorldExample'),
  'pascal-case-converter': transformTest('hello world example', 'HelloWorldExample'),
  'snake-case-converter': transformTest('Hello World Example', 'hello_world_example'),
  'kebab-case-converter': transformTest('Hello World Example', 'hello-world-example'),
  'constant-case-converter': transformTest('Hello World Example', 'HELLO_WORLD_EXAMPLE'),
  'alternating-case-converter': transformTest('hello', 'hElLo'),
  'inverse-case-converter': transformTest('Hello World', 'hELLO wORLD'),
  'reverse-text': async (page) => {
    await fillText(page, 'Stressed');
    assert.equal(await output(page), 'dessertS');
    await fillText(page, 'ab😀c');
    assert.equal(await output(page), 'c😀ba');
  },

  /* ---------------- textStats ---------------- */
  'word-counter': async (page) => {
    await fillText(page, statsText);
    assert.equal(await stat(page, 'Words'), '9');
    assert.equal(await stat(page, 'Characters'), '52');
    assert.equal(await stat(page, 'Characters (no spaces)'), '43');
    assert.equal(await stat(page, 'Sentences'), '3');
    assert.equal(await stat(page, 'Paragraphs'), '2');
    assert.equal(await stat(page, 'Lines'), '3');
    assert.equal(await stat(page, 'Reading time'), '< 1 min');
    assert.equal(await stat(page, 'Unique words'), '9');
  },
  'character-counter': async (page) => {
    await fillText(page, 'abc def');
    assert.equal(await stat(page, 'Characters'), '7');
    assert.equal(await stat(page, 'Characters (no spaces)'), '6');
    assert.equal(await stat(page, 'Words'), '2');
    await page.locator('#tool-mount button:has-text("Clear")').click();
    assert.equal(await stat(page, 'Characters'), '0');
    assert.equal(await stat(page, 'Words'), '0');
    assert.equal(await stat(page, 'Reading time'), '0 min');
  },

  /* ---------------- textLines ---------------- */
  'remove-duplicate-lines': async (page) => {
    await fillText(page, 'apple\nbanana\nApple\ncherry\n\napple');
    assert.equal(await output(page), 'apple\nbanana\nApple\ncherry\n');
    await page.locator('#tool-mount input[type=checkbox]').uncheck();
    assert.equal(await output(page), 'apple\nbanana\ncherry\n');
  },
  'sort-lines': async (page) => {
    await fillText(page, 'banana\napple\ncherry');
    assert.equal(await output(page), 'apple\nbanana\ncherry');
    await page.locator('#tool-mount select.tn-select').selectOption('za');
    assert.equal(await output(page), 'cherry\nbanana\napple');
    await page.locator('#tool-mount select.tn-select').selectOption('lenasc');
    assert.equal(await output(page), 'apple\nbanana\ncherry');
    await fillText(page, '10\n2\n1');
    await page.locator('#tool-mount select.tn-select').selectOption('nasc');
    assert.equal(await output(page), '1\n2\n10');
    await page.locator('#tool-mount select.tn-select').selectOption('ndesc');
    assert.equal(await output(page), '10\n2\n1');
    await page.locator('#tool-mount button:has-text("Process")').click();
    assert.equal(await output(page), '10\n2\n1');
  },
  'remove-empty-lines': async (page) => {
    await fillText(page, 'a\n\nb\n   \n\nc');
    assert.equal(await output(page), 'a\nb\nc');
  },
  'reverse-lines': async (page) => {
    await fillText(page, 'one\ntwo\nthree');
    assert.equal(await output(page), 'three\ntwo\none');
  },
  'shuffle-lines': async (page) => {
    const lines = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
    await fillText(page, lines.join('\n'));
    const first = (await output(page)).split('\n');
    assert.equal(first.length, lines.length);
    assert.deepEqual([...first].sort(), [...lines].sort());
    await page.locator('#tool-mount button:has-text("Shuffle again")').click();
    const second = (await output(page)).split('\n');
    assert.equal(second.length, lines.length);
    assert.deepEqual([...second].sort(), [...lines].sort());
  },
  'add-line-numbers': async (page) => {
    await fillText(page, 'alpha\nbeta\ngamma');
    assert.equal(await output(page), '1. alpha\n2. beta\n3. gamma');
  },
  'remove-line-breaks': async (page) => {
    await fillText(page, 'Hello\n  world\nfoo');
    assert.equal(await output(page), 'Hello world foo');
  },
  'remove-extra-spaces': async (page) => {
    await fillText(page, 'a   b\tc \n  d  e  ');
    assert.equal(await output(page), 'a b c\nd e');
  },
  'remove-punctuation': async (page) => {
    await fillText(page, "Hello, world! It's 2024.");
    assert.equal(await output(page), 'Hello world Its 2024');
  },

  /* ---------------- textReplace ---------------- */
  'find-and-replace': async (page) => {
    const find = page.locator('#tool-mount label.tn-field:has-text("Find") input.tn-input');
    const repl = page.locator('#tool-mount label.tn-field:has-text("Replace with") input.tn-input');
    const boxes = page.locator('#tool-mount input[type=checkbox]');
    const badge = page.locator('#tool-mount .tn-badge');
    await fillText(page, 'The cat sat on the cat.');
    await find.fill('cat');
    await repl.fill('dog');
    assert.equal(await output(page), 'The dog sat on the dog.');
    assert.equal(await badge.textContent(), '2 replacements');
    await find.fill('CAT');
    assert.equal(await output(page), 'The cat sat on the cat.');
    assert.equal(await badge.textContent(), '0 replacements');
    await boxes.nth(1).uncheck();
    assert.equal(await output(page), 'The dog sat on the dog.');
    assert.equal(await badge.textContent(), '2 replacements');
    await boxes.nth(1).check();
    await boxes.nth(0).check();
    await find.fill('(\\d+)');
    await repl.fill('#$1');
    await fillText(page, 'a1 b22');
    assert.equal(await output(page), 'a#1 b#22');
    assert.equal(await badge.textContent(), '2 replacements');
    await find.fill('(');
    assert.ok((await output(page)).startsWith('Invalid regular expression'));
    assert.equal(await badge.textContent(), 'Error');
  },

  /* ---------------- textExtract ---------------- */
  'extract-emails': async (page) => {
    await fillText(page, 'Contact a@b.com or x.y@z.co.uk, duplicate a@b.com');
    assert.equal(await output(page), 'a@b.com\nx.y@z.co.uk');
    assert.equal(await page.locator('#tool-mount .tn-badge').textContent(), '3 found · 2 unique');
  },
  'extract-urls': async (page) => {
    await fillText(page, 'See https://example.com/a and www.test.org now then http://a.io end');
    assert.equal(await output(page), 'https://example.com/a\nwww.test.org\nhttp://a.io');
    assert.equal(await page.locator('#tool-mount .tn-badge').textContent(), '3 found · 3 unique');
  },
  'extract-numbers': async (page) => {
    await fillText(page, 'Order 12 of -3.5 at 2024, total 12');
    assert.equal(await output(page), '12\n-3.5\n2024');
    assert.equal(await page.locator('#tool-mount .tn-badge').textContent(), '4 found · 3 unique');
  },

  /* ---------------- wordFrequency ---------------- */
  'word-frequency': async (page) => {
    await fillText(page, 'The cat the CAT dog. the');
    const rows = await page.locator('#tool-mount .tn-table tbody tr').evaluateAll((trs) =>
      trs.map((tr) => Array.from(tr.querySelectorAll('td')).map((td) => td.textContent))
    );
    assert.deepEqual(rows, [
      ['the', '3', '50.00%'],
      ['cat', '2', '33.33%'],
      ['dog', '1', '16.67%'],
    ]);
    await fillText(page, '');
    assert.equal(await page.locator('#tool-mount .tn-empty').textContent(), 'No words to analyze yet.');
  },

  /* ---------------- diff ---------------- */
  'text-diff': async (page) => {
    const [a, b] = [page.locator(IN).nth(0), page.locator(IN).nth(1)];
    const badge = page.locator('#tool-mount .tn-badge');
    const rows = () => page.locator('#tool-mount .diff-line').evaluateAll((els) => els.map((el) => [el.className, el.textContent]));
    await a.fill('alpha\nbeta\ngamma');
    await b.fill('alpha\nbeta\ngamma');
    assert.equal(await badge.textContent(), '0 removed · 0 added');
    assert.deepEqual(await rows(), [
      ['diff-line same', '  alpha'],
      ['diff-line same', '  beta'],
      ['diff-line same', '  gamma'],
    ]);
    await b.fill('alpha\nBETA\ngamma');
    assert.equal(await badge.textContent(), '1 removed · 1 added');
    assert.deepEqual(await rows(), [
      ['diff-line same', '  alpha'],
      ['diff-line del', '− beta'],
      ['diff-line add', '+ BETA'],
      ['diff-line same', '  gamma'],
    ]);
  },

  /* ---------------- palindrome ---------------- */
  'palindrome-checker': async (page) => {
    const input = page.locator('#tool-mount input.tn-input');
    const verdict = page.locator('#tool-mount .tn-verdict');
    assert.equal(await verdict.textContent(), 'Waiting for input…');
    await input.fill('Racecar!');
    assert.equal(await verdict.textContent(), '✓ “Racecar!” is a palindrome');
    assert.ok((await verdict.getAttribute('class')).includes('ok'));
    await input.fill('hello');
    assert.equal(await verdict.textContent(), '✗ “hello” is not a palindrome');
    assert.ok((await verdict.getAttribute('class')).includes('no'));
    await input.fill('Never odd or even');
    assert.equal(await verdict.textContent(), '✓ “Never odd or even” is a palindrome');
  },

  /* ---------------- fancyText ---------------- */
  'fancy-text-generator': async (page) => {
    const rows = page.locator('#tool-mount .tn-fancy-row');
    assert.equal(await rows.count(), 12);
    const texts = () => page.locator('#tool-mount .tn-fancy-text').evaluateAll((els) => els.map((el) => el.textContent));
    assert.equal((await texts())[0], '𝐓𝐨𝐨𝐥𝐤𝐢𝐭𝐒𝐦𝐢𝐭𝐡');
    await fillText(page, 'Hi');
    const out = await texts();
    assert.deepEqual(out, ['𝐇𝐢', '𝐻𝑖', '𝑯𝒊', '𝒣𝒾', '𝓗𝓲', '𝔋𝔦', '𝔿𝕚', '𝙷𝚒', 'Ⓗⓘ', '🄷🄸', 'Ｈｉ', 'ʜɪ']);
    assert.equal(await rows.first().locator('button:has-text("Copy")').count(), 1);
  },

  /* ---------------- emojiRemover ---------------- */
  'emoji-remover': async (page) => {
    const box = page.locator('#tool-mount input[type=checkbox]');
    await fillText(page, 'Hello 😀 world 👍!  test');
    assert.equal(await output(page), 'Hello world ! test');
    await box.uncheck();
    assert.equal(await output(page), 'Hello  world !  test');
    await box.check();
    await fillText(page, '👨‍👩‍👧 family ❤️ rocks 🎉🎉');
    assert.equal(await output(page), ' family rocks');
  },

  /* ---------------- readingTime ---------------- */
  'reading-time-calculator': async (page) => {
    const main = page.locator('#tool-mount .tn-result-main');
    const sub = page.locator('#tool-mount .tn-result-sub');
    assert.equal(await page.locator('#tool-mount .tn-empty').textContent(), 'Paste text to estimate reading time.');
    await fillText(page, Array(450).fill('w').join(' '));
    assert.equal(await main.textContent(), '2 min read');
    assert.equal(await sub.textContent(), '450 words · 899 characters');
    const table = await page.locator('#tool-mount .tn-table tbody tr').evaluateAll((trs) =>
      trs.map((tr) => [tr.querySelector('th').textContent, tr.querySelector('td').textContent])
    );
    assert.deepEqual(table, [
      ['Fast reader (300 wpm)', '2 min'],
      ['Average (220 wpm)', '2 min'],
      ['Careful (150 wpm)', '3 min'],
      ['Speaking aloud (~130 wpm)', '3 min'],
    ]);
  },

  /* ---------------- numberToWords ---------------- */
  'numbers-to-words': async (page) => {
    const input = page.locator('#tool-mount input[type=number]');
    const convert = page.locator('#tool-mount button:has-text("Convert to words")');
    assert.equal(await output(page), 'one thousand two hundred thirty-four');
    const cases = [
      [42, 'forty-two'],
      [0, 'zero'],
      [12.5, 'twelve and 50/100'],
      [-7, 'minus seven'],
      [100, 'one hundred'],
      [999, 'nine hundred ninety-nine'],
      [2024, 'two thousand twenty-four'],
      [1000000, 'one million'],
    ];
    for (const [value, words] of cases) {
      await input.fill(String(value));
      await convert.click();
      assert.equal(await output(page), words, `number ${value}`);
    }
    const { download, text } = await downloadOutput(page);
    assert.equal(text, 'one million');
    assert.equal(download.suggestedFilename(), 'number-in-words.txt');
  },

  /* ---------------- CSV to Markdown table ---------------- */
  'csv-to-markdown-table': async (page) => {
    await fillText(page, 'name,role,score\nAda,engineer,99\nLinus,maintainer,95');
    assert.equal(await output(page), [
      '| name | role | score |',
      '| --- | --- | ---: |',
      '| Ada | engineer | 99 |',
      '| Linus | maintainer | 95 |',
    ].join('\n'));

    await fillText(page, 'a,b\n"hello, world","say ""hi"""');
    assert.equal(await output(page), '| a | b |\n| --- | --- |\n| hello, world | say "hi" |');

    await fillText(page, 'name,expr\na,1|2');
    assert.equal(await output(page), '| name | expr |\n| --- | --- |\n| a | 1\\|2 |');

    await fillText(page, 'a\tb\n1\t2');
    assert.equal(await output(page), '| a | b |\n| ---: | ---: |\n| 1 | 2 |');

    await fillText(page, 'a;b\nx;y');
    await page.locator('#tool-mount select.tn-select').selectOption(';');
    assert.equal(await output(page), '| a | b |\n| --- | --- |\n| x | y |');

    await fillText(page, 'a,b\n"line1\nline2",x');
    await page.locator('#tool-mount select.tn-select').selectOption('auto');
    assert.equal(await output(page), '| a | b |\n| --- | --- |\n| line1<br>line2 | x |');

    const { download, text } = await downloadOutput(page);
    assert.equal(download.suggestedFilename(), 'table.md');
    assert.equal(text, await output(page));

    await fillText(page, '   ');
    assert.equal(await output(page), 'Paste CSV, TSV or pipe-separated data to get a ready-to-paste Markdown table.');
  },

  /* ---------------- Subtitle converter (SRT / VTT) ---------------- */
  'subtitle-converter': async (page) => {
    const srt = '1\n00:00:01,000 --> 00:00:04,000\nHello, world!\n\n2\n00:00:05,500 --> 00:00:08,000\nSubtitles shift cleanly.';
    const format = page.locator('#tool-mount select.tn-select').nth(0);
    const rate = page.locator('#tool-mount select.tn-select').nth(1);
    const shift = page.locator('#tool-mount input[type=number]');
    const status = page.locator('#tool-mount > p.tn-hint');

    await fillText(page, srt);
    assert.equal(await output(page),
      '1\n00:00:01,000 --> 00:00:04,000\nHello, world!\n\n2\n00:00:05,500 --> 00:00:08,000\nSubtitles shift cleanly.\n');
    assert.equal(await status.textContent(), '2 cues converted to SubRip.');

    await format.selectOption('vtt');
    assert.equal(await output(page),
      'WEBVTT\n\n00:00:01.000 --> 00:00:04.000\nHello, world!\n\n00:00:05.500 --> 00:00:08.000\nSubtitles shift cleanly.\n');
    assert.equal(await status.textContent(), '2 cues converted to WebVTT.');

    await format.selectOption('srt');
    await shift.fill('1.5');
    assert.equal(await output(page),
      '1\n00:00:02,500 --> 00:00:05,500\nHello, world!\n\n2\n00:00:07,000 --> 00:00:09,500\nSubtitles shift cleanly.\n');
    assert.equal(await status.textContent(), '2 cues converted to SubRip, shifted by +1.5s.');

    await shift.fill('0');
    await rate.selectOption('24/25');
    assert.equal(await output(page),
      '1\n00:00:00,960 --> 00:00:03,840\nHello, world!\n\n2\n00:00:05,280 --> 00:00:07,680\nSubtitles shift cleanly.\n');
    assert.equal(await status.textContent(), '2 cues converted to SubRip, frame rate ×0.9600.');

    await rate.selectOption('25/23.976');
    assert.equal(await output(page),
      '1\n00:00:01,043 --> 00:00:04,171\nHello, world!\n\n2\n00:00:05,735 --> 00:00:08,342\nSubtitles shift cleanly.\n');
    assert.equal(await status.textContent(), '2 cues converted to SubRip, frame rate ×1.0427.');

    await rate.selectOption('1');
    await fillText(page, 'WEBVTT\n\n00:01.000 --> 00:03.000\nHi there');
    assert.equal(await output(page), '1\n00:00:01,000 --> 00:00:03,000\nHi there\n');

    await fillText(page, 'just text');
    assert.equal(await status.textContent(), 'No cues found — make sure the file has SRT or WebVTT timecodes (00:00:01,000 --> 00:00:04,000).');
    await fillText(page, '');
    assert.equal(await output(page), '');
    assert.equal(await status.textContent(), 'Paste an SRT or WebVTT file to convert it.');
  },
};
