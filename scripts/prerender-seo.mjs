import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SITE_ORIGIN = 'https://nyayadevate.in';
const LASTMOD = '2026-12-19';

const routesPath = path.join(ROOT, 'src', 'data', 'seoRoutes.json');
const routes = JSON.parse(fs.readFileSync(routesPath, 'utf8'));

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildSitemapXml(routeList) {
  const urlBlocks = routeList
    .filter((r) => !r.path.startsWith('/vault'))
    .map((r) => {
      const loc = `${SITE_ORIGIN}${r.path}`;
      const imageBlock =
        r.path === '/'
          ? `\n    <image:image>\n      <image:loc>${SITE_ORIGIN}/assets/logo-primary.png</image:loc>\n      <image:title>ನ್ಯಾಯ ದೇವತೆ (NYAYA DEVATE) — ಕರ್ನಾಟಕ ಕಾನೂನು ಅರಿವು ವೇದಿಕೆ</image:title>\n    </image:image>`
          : '';
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
    <xhtml:link rel="alternate" hreflang="kn-IN" href="${loc}" />
    <xhtml:link rel="alternate" hreflang="en-IN" href="${loc}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${loc}" />${imageBlock}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
${urlBlocks}
</urlset>
`;
}

function buildRouteJsonLd(route) {
  const url = `${SITE_ORIGIN}${route.path}`;
  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${url}#webpage`,
          url,
          name: route.titleKn,
          alternateName: route.titleEn,
          description: route.descriptionKn,
          inLanguage: ['kn-IN', 'en-IN'],
          isPartOf: {
            '@type': 'WebSite',
            name: 'ನ್ಯಾಯ ದೇವತೆ (NYAYA DEVATE)',
            url: `${SITE_ORIGIN}/`
          },
          about: {
            '@type': 'Thing',
            name: 'Karnataka Public Legal Awareness & Document Preparation (BCI Rule 36)'
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'ನ್ಯಾಯ ದೇವತೆ (Home)',
              item: `${SITE_ORIGIN}/`
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: route.titleEn.split('|')[0].trim(),
              item: url
            }
          ]
        }
      ]
    },
    null,
    2
  );
}

function injectRouteSeoHtml(baseHtml, route) {
  const url = `${SITE_ORIGIN}${route.path}`;
  const tKn = escapeHtml(route.titleKn);
  const dKn = escapeHtml(route.descriptionKn);
  const dEn = escapeHtml(route.descriptionEn);
  const kw = escapeHtml(route.keywords);

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${tKn}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${dKn}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"[\s\S]*?\/>/i,
    `<meta name="keywords" content="${kw}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/i,
    `<link rel="canonical" href="${url}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="kn-IN"\s+href="[^"]*"\s*\/>/i,
    `<link rel="alternate" hreflang="kn-IN" href="${url}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="en-IN"\s+href="[^"]*"\s*\/>/i,
    `<link rel="alternate" hreflang="en-IN" href="${url}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[^"]*"\s*\/>/i,
    `<link rel="alternate" hreflang="x-default" href="${url}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:title" content="${tKn}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${dKn}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:url" content="${url}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/i,
    `<meta name="twitter:title" content="${escapeHtml(route.titleEn)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${dEn}" />`
  );

  const ldScript = `    <script type="application/ld+json">\n${buildRouteJsonLd(route)}\n    </script>\n  </head>`;
  html = html.replace(/<\/head>/i, ldScript);

  const noscriptSummary = `<div id="root"></div>
    <noscript>
      <main style="max-width:780px;margin:24px auto;padding:20px;font-family:sans-serif;line-height:1.6;">
        <h1>${tKn}</h1>
        <p>${dKn}</p>
        <p>${dEn}</p>
        <p><a href="/">ನ್ಯಾಯ ದೇವತೆ ಮುಖಪುಟ (Nyaya Devate Home)</a> • BCI Rule 36: Public legal awareness only, not legal advice.</p>
      </main>
    </noscript>`;
  html = html.replace('<div id="root"></div>', noscriptSummary);

  return html;
}

// 1. Always write expanded sitemap.xml to public/sitemap.xml
const sitemapXml = buildSitemapXml(routes);
fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

// 2. If dist/index.html exists, write dist/sitemap.xml + 35 static sub-route HTML files
const distDir = path.join(ROOT, 'dist');
const distIndexPath = path.join(distDir, 'index.html');
let generatedSubRoutes = 0;

if (fs.existsSync(distIndexPath)) {
  const baseHtml = fs.readFileSync(distIndexPath, 'utf8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  for (const route of routes) {
    if (route.path === '/' || route.path.startsWith('/vault')) continue;
    const slug = route.path.replace(/^\/+|\/+$/g, '');
    if (!slug) continue;
    const outDir = path.join(distDir, slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), injectRouteSeoHtml(baseHtml, route), 'utf8');
    generatedSubRoutes++;
  }
}

console.log(
  `[SEO PRERENDER] Sitemap URLs: ${routes.length} | Pre-rendered sub-route HTML pages: ${generatedSubRoutes}`
);