/**
 * Generates web/species/<id>.html, the page a shared species link shows when the app does not open.
 * Runs on every site deploy (.github/workflows/deploy-web.yml); the output is gitignored.
 *
 * Usage: node scripts/build-species-pages.js
 */
const fs = require('fs');
const path = require('path');

const SITE_URL = 'https://asfabelhasdobrasil.com.br';
const PACKAGE = 'com.sobreirami.asfabelhasdobrasil';
const OUTPUT_DIR = path.join(__dirname, '..', 'web', 'species');

const CONSERVATION = {
  'least-concern': ['Pouco Preocupante', 'var(--c-least)'],
  vulnerable: ['Vulnerável', 'var(--c-vuln)'],
  endangered: ['Em Perigo', 'var(--c-endan)'],
  'critically-endangered': ['Criticamente em Perigo', 'var(--c-endan)'],
  'data-deficient': ['Dados Insuficientes', 'var(--faint)'],
  'not-evaluated': ['Não Avaliada', 'var(--faint)'],
};

const escapeHtml = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]
  );

/** The referrer reaches the app after the install (see src/utils/speciesLink.ts). */
const playStoreUrl = (id) =>
  `https://play.google.com/store/apps/details?id=${PACKAGE}&referrer=${encodeURIComponent(`species=${id}`)}`;

/** Android opens the app by package name, or the store when it is not installed. */
const intentUrl = (id) =>
  `intent://asfabelhasdobrasil.com.br/species/${id}#Intent;scheme=https;package=${PACKAGE};` +
  `S.browser_fallback_url=${encodeURIComponent(playStoreUrl(id))};end`;

function renderPage(species) {
  const url = `${SITE_URL}/species/${species.id}`;
  const name = escapeHtml(species.commonName);
  const scientific = escapeHtml(species.scientificName);
  const description = escapeHtml(species.shortDescription.replace(/[.]?$/, '.'));
  const photo = species.photos?.original || '';
  const credit = species.iNaturalistPhotos?.[0];
  const image = escapeHtml(photo || `${SITE_URL}/assets/bee-mascot.webp`);
  const [status, statusColor] = CONSERVATION[species.conservationStatus];
  const figure = photo
    ? `<img class="sp-photo" src="${image}" alt="Foto de ${name}" />`
    : `<img class="sp-photo sp-mascot" src="/assets/bee-mascot.webp" alt="" />`;
  const caption = credit
    ? `<figcaption>Foto: ${escapeHtml(credit.photographerName)}, <a href="${escapeHtml(credit.licenseUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(credit.licenseCode.toUpperCase())}</a>, via iNaturalist</figcaption>`
    : '';

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${name} (${scientific}) — ASF Abelhas do Brasil</title>
  <meta name="description" content="${description}" />
  <meta property="og:title" content="${name} (${scientific})" />
  <meta property="og:description" content="${description}" />
  <meta property="og:type" content="article" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${image}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="canonical" href="${url}" />
  <link rel="icon" href="/favicon.png" type="image/png" />
  <link rel="stylesheet" href="/styles.css?v=3" />
</head>
<body>
<header class="nav">
  <div class="wrap nav-inner">
    <a class="brand" href="/" aria-label="ASF Abelhas do Brasil — início">
      <img src="/assets/logo.webp" alt="" width="38" height="38" />
      <span>ASF Abelhas<br><small>Abelhas sem ferrão do Brasil</small></span>
    </a>
  </div>
</header>
<main class="wrap sp">
  <figure class="sp-figure">
    ${figure}
    ${caption}
  </figure>
  <div class="sp-info">
    <span class="tag"><span class="dot" style="background:${statusColor}"></span> ${status}</span>
    <h1>${name}</h1>
    <p class="sp-scientific">${scientific}</p>
    <p class="sp-description">${description}</p>
    <p class="sp-description">Biomas: ${escapeHtml(species.biomes.join(', '))}</p>
    <div class="sp-actions">
      <a class="btn-honey" id="open-app" href="${escapeHtml(intentUrl(species.id))}" hidden>Abrir no app</a>
      <a class="btn-honey" id="install-app" href="${escapeHtml(playStoreUrl(species.id))}">Instalar no Google Play</a>
    </div>
    <p class="sp-note" id="open-note" hidden>Se você ainda não tem o app, o botão leva ao Google Play.</p>
  </div>
</main>
<footer>
  <div class="wrap">
    <div class="foot-bottom">
      <p>© 2026 ASF Abelhas do Brasil · <a href="/privacidade">Política de privacidade</a></p>
    </div>
  </div>
</footer>
<script>
  // intent:// links only work on Android
  if (/Android/i.test(navigator.userAgent)) {
    document.getElementById('open-app').hidden = false;
    document.getElementById('open-note').hidden = false;
    document.getElementById('install-app').hidden = true;
  }
</script>
</body>
</html>
`;
}

const { species } = JSON.parse(fs.readFileSync(path.join(__dirname, 'species-data.json'), 'utf8'));

fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUTPUT_DIR, { recursive: true });
for (const item of species) {
  if (!/^[a-z0-9-]+$/.test(item.id)) throw new Error(`Invalid species id: ${item.id}`);
  fs.writeFileSync(path.join(OUTPUT_DIR, `${item.id}.html`), renderPage(item));
}
console.log(`${species.length} species pages written to web/species/`);
