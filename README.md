# Hamilton Decorating website

Static site for [hamiltondecorating.co.uk](https://hamiltondecorating.co.uk/), published by GitHub Pages from the `main` branch.

- `index.html` is the home page and has its own styles in the file. Other pages use `assets/css/style.css`.
- Each service and town has its own folder with an `index.html`.
- `assets/js/site.js` runs the quote form, conversion tracking and cookie banner. The Google Analytics ID, Google Ads ID and labels, and Web3Forms key go at the top of that file.
- `_includes` holds the header and footer used by the privacy notice.
- Gallery photos are in `assets/img/gallery`, with smaller WebP copies in its `webp` folder.
- Add new pages to `sitemap.xml`.
