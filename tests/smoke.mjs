// Smoke spec: proves the harness end to end with three trivial tools.
import assert from 'node:assert/strict';
import { clickButton, getOutputText } from './lib/helpers.mjs';

const TEXT_INPUT = '#tool-mount textarea.tn-input:not(.tn-output)';

async function statValue(page, label) {
  const card = page.locator('#tool-mount .tn-stat').filter({
    has: page.locator('span', { hasText: new RegExp(`^${label.replace(/[()]/g, '\\$&')}$`) }),
  });
  assert.equal(await card.count(), 1, `one stat card labelled "${label}"`);
  return (await card.locator('strong').textContent()).trim();
}

export default {
  'uppercase-converter': async (page) => {
    await page.locator(TEXT_INPUT).first().fill('hello World 123');
    await clickButton(page, 'Transform');
    assert.equal(await getOutputText(page), 'HELLO WORLD 123');
  },

  'percentage-calculator': async (page) => {
    const main = page.locator('#tool-mount .tn-result-main');
    assert.equal((await main.textContent()).trim(), '30', 'default 15% of 200');
    const numbers = page.locator('#tool-mount input[type="number"]');
    await numbers.nth(0).fill('25');
    await numbers.nth(1).fill('80');
    assert.equal((await main.textContent()).trim(), '20', '25% of 80');
  },

  'word-counter': async (page) => {
    await page.locator(TEXT_INPUT).first().fill('Hello world from ToolkitSmith');
    assert.equal(await statValue(page, 'Words'), '4');
    assert.equal(await statValue(page, 'Characters'), '29');
  },
};
