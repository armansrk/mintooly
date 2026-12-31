/* Language switcher and hreflang helpers shared by the English build and the localized renderer. */
import { ALL_LANGS, alternates, hasLocalizedPage, pagePath } from './locales.mjs';
import { esc, GLOBE_ICON } from './shared.mjs';

/* code -> path for each language on the current page.
   Priority pages link to their localized equivalent; pages without one link non-English
   languages to that locale's homepage and English to the English page. */
export function switcherTargets({ kind, slug, enPath }) {
  if (kind && hasLocalizedPage(kind, slug)) {
    const targets = {};
    for (const l of ALL_LANGS) targets[l.code] = pagePath(l.code, kind, slug);
    return targets;
  }
  const targets = { en: enPath || '/' };
  for (const l of ALL_LANGS) if (l.code !== 'en') targets[l.code] = `/${l.code}/`;
  return targets;
}

/* Native <details> switcher: keyboard accessible and fully functional without JavaScript.
   `lang` is the current language record, `ui` the resolved ui strings of the current page. */
export function languageSwitcher({ lang, ui, targets }) {
  const items = ALL_LANGS.map((l) => {
    const current = l.code === lang.code;
    return `<li><a href="${esc(targets[l.code])}" hreflang="${l.hreflang}" lang="${l.htmlLang}"${current ? ' aria-current="true"' : ''}>${esc(l.name)}</a></li>`;
  }).join('');
  return `<details class="tn-lang">
<summary aria-label="${esc(ui.language)}: ${esc(lang.name)}" title="${esc(ui.language)}">${GLOBE_ICON}<span class="tn-lang-code">${esc(lang.short)}</span></summary>
<ul class="tn-lang-menu">${items}</ul>
</details>`;
}

/* Reciprocal hreflang links for a priority page: en + every locale + x-default. */
export function hreflangTags(site, kind, slug = '') {
  return alternates(kind, slug)
    .map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${esc(site + a.href)}">`)
    .join('\n');
}
