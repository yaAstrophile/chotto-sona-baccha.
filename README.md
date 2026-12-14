# For Antara Labiba Risa — Birthday Experience

A mobile-first, single-page birthday experience with an envelope opening, birthday reveal, interactive gift, personal note and animated finale.

## Run locally
Open `index.html` in a modern browser. For best results, use a local development server (for example VS Code Live Server).

## Publish with GitHub Pages
1. Create a new public GitHub repository, e.g. `chotto-sona-baccha`.
2. Upload the contents of this folder to the repository root (make sure `index.html` is at the root).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish and open the URL shown in the Pages settings.

## Customize
- Birthday name, date, wording and signature: edit `index.html`.
- Colors and typography: edit CSS variables at the top of `css/main.css`.
- Envelope and gift interactions: `js/envelope.js` and `js/gift.js`.
- Replay behavior: `js/finale.js`.

## Notes
- No photos, audio, backend, database or API keys are required.
- Google Fonts and GSAP are loaded from CDNs, so an internet connection is needed for those external assets. The page still has system-font fallbacks.
- Animations respect the visitor's reduced-motion preference.
- Test on an actual phone before sharing the link.
