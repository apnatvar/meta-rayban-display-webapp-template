# Meta Ray-Ban Display Web App Instructions

Use these rules for every app built from this template.

Primary references:
- Toolkit: https://github.com/facebookincubator/meta-wearables-webapp
- Docs: https://wearables.developer.meta.com/docs/develop/webapps
- Full API reference when available: https://wearables.developer.meta.com/llms.txt?full=true

## Non-Negotiable Display Rules

- The app targets a fixed `600x600` viewport.
- Use `<meta name="viewport" content="width=600, height=600, initial-scale=1.0, user-scalable=no">`.
- The page background may be `#000000` because black appears transparent on the additive display.
- Do not use pure black for visible UI surfaces. Use dark gray surfaces such as `#101216`, `#1c1e21`, or `#252932`.
- White is the most visible color. Keep text high contrast and readable.
- Keep all content inside the 8px safe margin.
- Avoid external fonts, remote icon libraries, heavy frameworks, and large assets.

## Input Rules

- There is no touchscreen or cursor.
- D-pad arrow keys move focus.
- Enter activates the focused element.
- Escape and Backspace navigate back.
- Every interactive item must have `.focusable`.
- Non-button interactive items must also have `tabindex="0"`.
- Every action element should have a `data-action` value.
- Focus must wrap and remain visible.

## App Shape

- Build one small function per app.
- Prefer two or three screens at most.
- Keep important actions reachable in three D-pad moves or fewer.
- Render useful content immediately; show loading and error states for network work.
- Use localStorage only for lightweight settings, cache, and user preferences.
- If sensors are unavailable, provide a demo or graceful fallback state.

## Publishing Rules

- Device testing requires a public HTTPS URL.
- Vercel is the default host for this template, but any public HTTPS host is valid.
- Keep `server.js`, `vercel.json`, and `package.json` Vercel-compatible.
- The glasses browser must not require Vercel login or deployment protection.
- Generate a QR code with this deep-link format:

```text
fb-viewapp://web_app_deep_link?appName=<app-name>&appUrl=<url-encoded-https-url>
```

## Verification Before Handoff

Run:

```bash
npm run check
```

Then manually verify:
- The app opens in a 600x600 browser viewport.
- Arrow keys move focus through every action.
- Enter activates actions.
- Escape/Backspace returns from secondary screens.
- No text spills out of the display.
- The page background is transparent black, while UI surfaces remain visible.
