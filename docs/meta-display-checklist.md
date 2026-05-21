# Meta Display Web App Checklist

Use this before every preview or publish.

## Layout

- [ ] `index.html` has the fixed 600x600 viewport meta tag.
- [ ] `html`, `body`, `#app`, and `.screen` are 600x600.
- [ ] Content respects the 8px safe zone.
- [ ] Scrolling areas are constrained inside the 600x600 display.
- [ ] Long labels wrap or truncate cleanly.

## Additive Display

- [ ] Page canvas uses `#000000` only where transparency is intended.
- [ ] Headers, panels, cards, nav bars, and buttons are dark gray, not pure black.
- [ ] Primary text is white or near-white.
- [ ] Secondary text remains readable over dark surfaces.

## D-pad UX

- [ ] Every interactive element has `.focusable`.
- [ ] Every action has `data-action`.
- [ ] Arrow keys move focus with wrap-around.
- [ ] Enter activates the focused element.
- [ ] Escape and Backspace navigate back.
- [ ] Focus state is bright and obvious.

## Performance

- [ ] No external font downloads.
- [ ] No unnecessary dependencies.
- [ ] No unbounded intervals or animation loops.
- [ ] Network calls show loading and error states.
- [ ] App shell is cached by the service worker.

## Publishing

- [ ] `npm run check` passes.
- [ ] App is hosted on public HTTPS.
- [ ] Deployment protection is disabled for glasses testing.
- [ ] QR code uses the `fb-viewapp://web_app_deep_link` format.
