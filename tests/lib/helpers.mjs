// Shared helpers for ToolkitSmith E2E spec authors. No dependencies beyond the
// Playwright `page` object the runner hands to every spec handler.
import { readFile } from 'node:fs/promises';

/** Wait until #tool-mount has rendered at least one child, then let the UI settle. */
export async function waitIdle(page, settleMs = 60) {
  await page.waitForFunction(() => {
    const mount = document.getElementById('tool-mount');
    return !!mount && mount.children.length > 0;
  }, null, { timeout: 10000 });
  if (settleMs > 0) await page.waitForTimeout(settleMs);
}

/**
 * Click a button by its visible text, or pass a Playwright locator directly.
 * Text matching prefers an exact accessible-name match inside #tool-mount,
 * falling back to a substring match there and then on the whole page.
 */
export async function clickButton(page, textOrLocator) {
  if (textOrLocator && typeof textOrLocator.click === 'function') {
    await textOrLocator.click();
    return;
  }
  if (typeof textOrLocator !== 'string') throw new Error('clickButton: pass a string or a locator');
  const exact = page.getByRole('button', { name: textOrLocator, exact: true });
  if (await exact.count()) {
    await exact.first().click();
    return;
  }
  const inMount = page.locator('#tool-mount button').filter({ hasText: textOrLocator });
  if (await inMount.count()) {
    await inMount.first().click();
    return;
  }
  const anywhere = page.locator('button').filter({ hasText: textOrLocator });
  if (await anywhere.count()) {
    await anywhere.first().click();
    return;
  }
  throw new Error(`clickButton: no button found with text "${textOrLocator}"`);
}

/**
 * Return the primary output text: first non-empty output textarea
 * (textarea.tn-output) value, else .tn-result-main text, else .tn-result-box
 * text, else the first <pre>/<code> text, else ''.
 */
export async function getOutputText(page) {
  return page.evaluate(() => {
    const mount = document.getElementById('tool-mount') || document;
    const area = mount.querySelector('textarea.tn-output');
    if (area && area.value && area.value.trim()) return area.value;
    for (const sel of ['.tn-result-main', '.tn-result-box', 'pre', 'code']) {
      const el = mount.querySelector(sel);
      const text = el ? (el.innerText ?? el.textContent ?? '') : '';
      if (text.trim()) return text.trim();
    }
    return area ? area.value : '';
  });
}

/**
 * Click something that triggers a browser download and resolve with
 * { name, buffer }. `clickAction` is either a locator or a function that
 * performs the click (e.g. `() => page.locator('button:has-text("Download")').click()`).
 */
export async function downloadFrom(page, clickAction) {
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    (async () => {
      if (typeof clickAction === 'function') return clickAction();
      if (clickAction && typeof clickAction.click === 'function') return clickAction.click();
      throw new Error('downloadFrom: pass a locator or a click function');
    })(),
  ]);
  const name = download.suggestedFilename();
  const stream = await download.createReadStream();
  const chunks = [];
  if (stream) {
    for await (const chunk of stream) chunks.push(chunk);
  } else {
    const p = await download.path();
    chunks.push(await readFile(p));
  }
  return { name, buffer: Buffer.concat(chunks) };
}
