# Kuleana Village — Foundation showcase

A small, static public overview of **Kuleana Village Foundation**.

The full Kuleana Village application is a private, local-first Windows desktop application. It runs on local services and is not hosted on GitHub Pages. This repository contains only the public showcase: the overview page, the neutral 4K demo map and demo screenshots. It intentionally contains no private village data, keys, runtime files, accounts or analytics.

## GitHub Pages

The site is plain HTML, CSS, JavaScript and local images. It requires no build step.

1. Open repository **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then save.

The published URL will be shown by GitHub once deployment completes.

## Local preview

Open `index.html` directly, or serve the folder locally:

```text
python -m http.server 8080
```

Then visit `http://127.0.0.1:8080/`.

## Files

- `index.html` — the static showcase
- `styles.css` — local styles
- `app.js` — demo-map place selection only
- `demo-map.jpg` — neutral 3840×2160 demo artwork
- `start-home.png`, `applied-home.png` — demo UI screenshots

Created by Kind Cloud Solutions · December 2026 · Version 3.3.3

© 2026 Kind Cloud Solutions. All rights reserved. No license to reuse or redistribute the artwork or app content is granted.
