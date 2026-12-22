# ASF Abelhas do Brasil — Website

Static site at [asfabelhasdobrasil.com.br](https://asfabelhasdobrasil.com.br), plain HTML and CSS in `web/`, hosted on GitHub Pages. No framework, no build step except the species pages.

| File                                         | What it is                                                                |
| -------------------------------------------- | ------------------------------------------------------------------------- |
| `web/index.html`                             | Landing page                                                              |
| `web/privacidade.html`                       | Privacy policy. The store listing and the app link to `/privacidade`      |
| `web/404.html`                               | Any other address, such as a species that is not in the dataset           |
| `web/species/<id>.html`                      | One page per species, **generated**, gitignored                           |
| `web/styles.css`                             | Styles of every page                                                      |
| `web/.well-known/assetlinks.json`            | Certificates that let Android open links in the app (Google Play and EAS) |
| `web/.well-known/apple-app-site-association` | iOS equivalent, still a placeholder                                       |
| `web/CNAME`                                  | Domain                                                                    |

## Preview

```bash
node scripts/build-species-pages.js
npx serve web        # any static server works
```

## Publishing

`.github/workflows/deploy-web.yml` runs on a push to `main` that changes `web/**`, `scripts/build-species-pages.js`, `scripts/species-data.json` or the workflow itself. It generates the species pages and pushes `web/` to the `gh-pages` branch. There is no staging: **the push is the release**. Other pushes do not touch the site.

## When you change something

- **`styles.css`:** bump `?v=` in the three HTML files and in `scripts/build-species-pages.js`, or browsers keep the old file.
- **App screens:** `web/assets/screen-*` and `store/play/screenshots/` show the same screens. Refresh both.
- **Catalog size or conservation status:** update the numbers in `index.html` and in `store/play/listing.pt-BR.md`.
- **Cookies, analytics, external fonts or any new data:** update the privacy policy first.
- **Conservation labels:** `build-species-pages.js` keeps its own copy of the Portuguese labels from `src/locales/pt-BR.ts`.
