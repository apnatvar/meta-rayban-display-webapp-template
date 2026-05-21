# Meta Glasses Web App Template

An empty, reusable starter for building many small function web apps for Meta Ray-Ban
Display glasses.

This repo starts with plain HTML, CSS, and JavaScript so each app can stay tiny, fast,
and easy to publish. It includes the Meta Wearables Web App AI toolkit under
`plugins/`, repo-local agent instructions, VS Code settings, a static server, Vercel
hosting config, a service worker, and QR/deployment helper scripts.

## Display Contract

- Viewport is fixed at `600x600`.
- `#000000` is intentional transparency on the additive display. Use it only for the
  page canvas.
- Visible UI surfaces use dark gray values such as `#101216` and `#1c1e21`.
- All interactions must work with D-pad arrows, Enter, Escape, and Backspace.
- All interactive elements need the `.focusable` class and a `data-action`.
- Keep actions shallow: a user should reach important actions in three D-pad moves or
  fewer.
- Keep the app lightweight: no external fonts, minimal dependencies, and no continuous
  timers when idle.

## Start A New App

1. Copy this repo to a new project folder.
2. Rename `package.json` fields and the text in `index.html`.
3. Replace the blank `home` screen with one focused utility.
4. Run `npm run check`.
5. Run `npm run dev` and open `http://localhost:3000`.
6. Use arrow keys plus Enter/Escape to test navigation.

## Publish

Meta Display Web Apps must be hosted at a public HTTPS URL. The included Vercel files
support both preview and production deploys:

```bash
npm run check
vercel --yes
vercel --prod
```

After publishing, create a deep-link QR code:

```bash
node scripts/make-qr-link.js "My App" "https://my-app.vercel.app"
python plugins/meta-wearables-webapp/skills/qr-code/scripts/qr_generator.py --png qr-publish.png "<deep-link-output>"
```

Manual setup is also available in the Meta AI app:

1. Open Meta AI on your phone.
2. Go to Devices > Display Glasses settings.
3. Open App connections > Web apps.
4. Add the app name and HTTPS URL.

## Repo Contents

- `index.html`, `styles.css`, `app.js`: empty app shell.
- `server.js`, `vercel.json`: static hosting for local and Vercel.
- `sw.js`, `manifest.webmanifest`: basic offline shell.
- `scripts/check-template.js`: validates glasses constraints before publish.
- `scripts/make-qr-link.js`: creates Meta Web App deep-link URLs.
- `AGENTS.md`: project rules for AI coding agents.
- `.agents/`, `plugins/`, `.github/`, `.vscode/`: committed tooling and skills.

## Source Material

This template is based on the public
`facebookincubator/meta-wearables-webapp` toolkit and the Meta Wearables Display Web
Apps guidance. The live docs URL is listed in `AGENTS.md` for future verification.
