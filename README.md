# Sidequest demo

The demo site for Sidequest, a student design project by Felicia Tiffany Hertada (Parsons, BFA Design & Technology): what the app is, who it's for ("Who are you?", the three people from the user research), how a sidequest goes (a scrolly story of one Tuesday off), and a Try the demo button.

Live: https://feliciatiffany.github.io/sidequest-demo/

- Try the demo opens the app at `https://side-questing-pi.vercel.app/try`, which signs you in as a guest at the demo location, so Check in works from anywhere. The app itself lives in a separate repository.
- A plain static page (`index.html`, `styles.css`, `site.js`, `assets/`), no build step. `site.js` only runs the persona tabs and the scrolly story; without it every persona and every story screen still shows. GitHub Pages serves it from `main`.
- The screens in `assets/` come from the app's `npm run welcome-shots` (branch `brand-badge-book`, 10 Dec 2026); copy them again when the app's screens change.
- Colours are only the brand's eight (pink, orange, yellow, teal, ink, cream, white, hairline: `BRAND` in the app's `src/prototype/theme/brand.ts`). Type is Poppins, and the page follows the app's rules: sentence case, no shadows, no hover styles.
- `assets/logo.svg`, `assets/stickers/` (one per sidequest) and `assets/badges/` are drawn by the app's own `waitingPinSvg`, `stickerSvg` and `badgeSvg`. Export them again when the catalog or the stickers change.

To view it locally:

```bash
python3 -m http.server 5180
```
