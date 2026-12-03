// Cole Goodwin theme for the Rivet signup widget (see rivetBase.ts for the
// token list). Values are the original SignupForm's, as measured by the
// evaluation harness (client-sites/_rivet-eval, baseline/cole.json):
//   fields   50px, cream fill, 1px brown/30 border, 6px radius, Eurostile 16px,
//            brown/40 placeholders, focus brown border + 2px brown/50 ring
//   layout   1 column, 2 from 640px (names, country + zip); 12px gaps
//   button   .btn-listen: full width, rust, cream Impact 16px bold uppercase,
//            0.04em tracking, 4px radius, hard 4px black shadow that presses in
//   consent  brown/60 11px, centered, rust underlined links, 28px under button

const BROWN = "#493629";
const CREAM = "#F9F0E3";
const RUST = "#B5502A";

export const RIVET_THEME_CSS = /* css */ `
:host {
  --dw-font: var(--font-body, "Eurostile", "Eurostile LT Std", Arial, sans-serif);
  --dw-font-display: var(--font-headline, Impact, "Haettenschweiler", "Arial Narrow Bold", sans-serif);

  --dw-cols: minmax(0, 1fr);
  --dw-gap-x: 12px;
  --dw-gap-y: 12px;
  --dw-span-email: 1 / -1;
  --dw-span-phone: 1 / -1;
  --dw-order-country: 5;
  --dw-order-zip: 6;

  --dw-field-height: 50px;
  --dw-field-bg: ${CREAM};
  --dw-field-border: rgb(73 54 41 / 0.3);
  --dw-field-border-width: 1px;
  --dw-field-radius: 6px;
  --dw-field-pad-x: 16px;
  --dw-field-size: 16px;
  --dw-field-weight: 400;
  --dw-field-text: ${BROWN};
  --dw-placeholder: rgb(73 54 41 / 0.4);
  --dw-dial-color: rgb(73 54 41 / 0.4);
  --dw-dial-size: 14px;
  --dw-focus-border: ${BROWN};
  --dw-focus-ring: 0 0 0 2px rgb(73 54 41 / 0.5);
  --dw-focus-outline: ${BROWN};
  --dw-error: ${RUST};
  --dw-error-size: 14px;
  --dw-check-radius: 4px;

  --dw-actions-gap: 16px;
  --dw-btn-width: 100%;
  --dw-btn-height: 44px;
  --dw-btn-pad-x: 32px;
  --dw-btn-bg: ${RUST};
  --dw-btn-fg: ${CREAM};
  --dw-btn-font: var(--dw-font-display);
  --dw-btn-size: 16px;
  --dw-btn-weight: 700;
  --dw-btn-transform: uppercase;
  --dw-btn-tracking: 0.04em;
  --dw-btn-radius: 4px;

  --dw-fine-gap: 28px;
  --dw-fine-color: rgb(73 54 41 / 0.6);
  --dw-fine-size: 11px;
  --dw-fine-lh: 1.625;
  --dw-fine-align: center;
  --dw-fine-link: ${RUST};
  --dw-fine-link-deco: underline;
  --dw-fine-link-weight: 400;

  --dw-menu-bg: ${CREAM};
  --dw-menu-border: rgb(73 54 41 / 0.3);
  --dw-menu-text: ${BROWN};
  --dw-menu-hover-bg: rgb(73 54 41 / 0.08);
  --dw-menu-shadow: 0 8px 24px rgb(73 54 41 / 0.15);

  --dw-subtitle-color: rgb(73 54 41 / 0.7);
  --dw-success-font: var(--dw-font-display);
  --dw-success-weight: 700;
  --dw-success-transform: uppercase;
  --dw-success-size: 24px;
  --dw-success-lh: 1.2;
  --dw-success-color: ${BROWN};
  --dw-success-sub-color: rgb(73 54 41 / 0.7);
  --dw-success-measure: 28rem;
}
@media (min-width: 640px) {
  :host { --dw-cols: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 768px) {
  :host { --dw-success-size: 28px; --dw-success-sub-size: 16px; }
}

/* .btn-listen: hard offset shadow that presses in on hover/active */
[data-dw=submit] {
  box-shadow: 4px 4px 0 #000 !important;
  transform: translate(0, 0);
  transition: transform 150ms ease, box-shadow 150ms ease !important;
}
[data-dw=submit]:hover:not(:disabled) { transform: translate(2px, 2px); box-shadow: 2px 2px 0 #000 !important; }
[data-dw=submit]:active:not(:disabled) { transform: translate(4px, 4px); box-shadow: 0 0 0 #000 !important; }
[data-dw=submit]:focus-visible { outline-color: ${CREAM} !important; }
/* the site's headline scale: Impact stretched 130% */
[data-dw=success-title] { transform: scaleX(1.3); transform-origin: center center; }
@media (prefers-reduced-motion: reduce) {
  [data-dw=submit] { transition: none !important; }
}
`;
