# Sidequest demo

The demo site for Sidequest, a student design project by Felicia Tiffany Hertada (Parsons, BFA Design & Technology): what the app is, how a sidequest goes, and a Try the demo button.

Live: https://feliciatiffany.github.io/sidequest-demo/

- Try the demo opens the app at `https://side-questing-pi.vercel.app/try`, which signs you in as a guest at the demo location, so Check in works from anywhere. The app itself lives in a separate repository.
- A plain static page (`index.html`, `styles.css`, `assets/`), no build step. GitHub Pages serves it from `main`.
- The screens in `assets/` come from the app's `npm run welcome-shots`; copy them again when the app's screens change.
- Colours are the app's "Sunset pop" palette, type is Poppins, and the page follows the app's rules: sentence case, no shadows, no hover styles.

To view it locally:

```bash
python3 -m http.server 5180
```
