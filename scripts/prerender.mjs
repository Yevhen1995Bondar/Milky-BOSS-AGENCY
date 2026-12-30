import fs from 'node:fs';
import path from 'node:path';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const META_PATH = path.join(ROOT_DIR, 'src', 'seo', 'routesMeta.json');

function escapeHtmlAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function safeJsonLd(data) {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}

function buildBreadcrumbJsonLd(siteOrigin, breadcrumbs) {
  if (!Array.isArray(breadcrumbs) || breadcrumbs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${siteOrigin}${crumb.path}`,
    })),
  };
}

function replaceMetaTag(html, attr, key, content) {
  const escaped = escapeHtmlAttr(content);
  const regex = new RegExp(
    `<meta\\s+[^>]*${attr}="${key.replaceAll(':', '\\:')}"[^>]*>`,
    'is'
  );
  const tag = `<meta ${attr}="${key}" content="${escaped}" />`;
  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function replaceLinkTag(html, rel, href, hreflang) {
  const escaped = escapeHtmlAttr(href);
  const regex = hreflang
    ? new RegExp(`<link\\s+[^>]*rel="${rel}"[^>]*hreflang="${hreflang}"[^>]*>`, 'is')
    : new RegExp(`<link\\s+[^>]*rel="${rel}"(?![^>]*hreflang=)[^>]*>`, 'is');
  const tag = hreflang
    ? `<link rel="${rel}" hreflang="${hreflang}" href="${escaped}" />`
    : `<link rel="${rel}" href="${escaped}" />`;
  if (regex.test(html)) {
    return html.replace(regex, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function buildFallbackMain(route, routes) {
  const navLinks = routes
    .filter((r) => r.path !== route.path)
    .slice(0, 10)
    .map(
      (r) =>
        `<li><a href="${escapeHtmlAttr(r.path)}" style="color:#f43f5e;">${escapeHtmlText(
          r.h1 || r.title
        )}</a></li>`
    )
    .join('\n          ');

  const bodyHtml = route.fallbackHtml
    ? route.fallbackHtml
    : `
        <p>${escapeHtmlText(route.summary)}</p>
        <p>Inhaber: Yevhen Bondar · Hirtsieferstraße 11, 51067 Köln · Telefon &amp; WhatsApp: <a href="tel:+4915730225786" style="color:#f43f5e;">+49 157 302 257 86</a> · E-Mail: <a href="mailto:agency@milkyboss.de" style="color:#f43f5e;">agency@milkyboss.de</a></p>
      `;

  return `<main style="max-width:860px;margin:0 auto;padding:32px 20px;font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;color:#e2e8f0;background:#090a0f;line-height:1.65;">
        <header style="margin-bottom:24px;">
          <p style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#f43f5e;margin:0 0 8px;">${escapeHtmlText(
            route.eyebrow || 'Milky BOSS Agency · Köln & NRW'
          )}</p>
          <h1 style="font-size:28px;line-height:1.2;margin:0 0 12px;color:#ffffff;">${escapeHtmlText(
            route.h1
          )}</h1>
          <p style="margin:0;color:#cbd5e1;">${escapeHtmlText(route.summary)}</p>
        </header>
        <section style="margin-bottom:28px;">
          ${bodyHtml}
        </section>
        <nav aria-label="Weitere Seiten" style="border-top:1px solid rgba(255,255,255,0.12);padding-top:20px;">
          <h2 style="font-size:16px;margin:0 0 10px;color:#ffffff;">Weitere Seiten auf agency.milkyboss.de</h2>
          <ul style="padding-left:18px;margin:0;">
            ${navLinks}
          </ul>
        </nav>
      </main>`;
}

function renderRouteHtml(templateHtml, metaConfig, route) {
  const canonicalUrl = `${metaConfig.siteOrigin}${route.path}`;
  let html = templateHtml;

  // Title
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(route.title)}</title>`
  );

  // Core meta & social tags
  html = replaceMetaTag(html, 'name', 'description', route.description);
  html = replaceMetaTag(
    html,
    'name',
    'robots',
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
  html = replaceMetaTag(html, 'property', 'og:title', route.title);
  html = replaceMetaTag(html, 'property', 'og:description', route.description);
  html = replaceMetaTag(html, 'property', 'og:url', canonicalUrl);
  html = replaceMetaTag(html, 'name', 'twitter:title', route.title);
  html = replaceMetaTag(html, 'name', 'twitter:description', route.description);

  // Canonical + strict de & x-default hreflang (remove any stray hreflang="en")
  html = replaceLinkTag(html, 'canonical', canonicalUrl);
  html = replaceLinkTag(html, 'alternate', canonicalUrl, 'de');
  html = replaceLinkTag(html, 'alternate', canonicalUrl, 'x-default');
  html = html.replace(/<link\s+[^>]*rel="alternate"[^>]*hreflang="en"[^>]*>\s*/gi, '');

  // Strip existing route-level JSON-LD blocks (keep everything else in <head>, including Consent Mode v2)
  html = html.replace(
    /<!--\s*Schema\.org JSON-LD:[^>]*-->\s*/gi,
    ''
  );
  html = html.replace(
    /<script\s+[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi,
    ''
  );

  // Inject fresh route-specific JSON-LD blocks
  const jsonLdBlocks = [metaConfig.organization, ...(route.jsonLd || [])];
  const breadcrumbSchema = buildBreadcrumbJsonLd(metaConfig.siteOrigin, route.breadcrumbs);
  if (breadcrumbSchema) {
    jsonLdBlocks.push(breadcrumbSchema);
  }
  const scriptsMarkup = jsonLdBlocks
    .map(
      (block) =>
        `    <script type="application/ld+json" data-route-jsonld="true">${safeJsonLd(block)}</script>`
    )
    .join('\n');
  html = html.replace('</head>', `${scriptsMarkup}\n  </head>`);

  // Inject semantic HTML fallback inside <noscript> and <div id="root">
  const fallbackMain = buildFallbackMain(route, metaConfig.routes);
  html = html.replace(
    /<noscript>[\s\S]*?<\/noscript>/i,
    `<noscript>\n      ${fallbackMain}\n    </noscript>`
  );
  html = html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${fallbackMain}</div>`
  );

  return html;
}

function buildSitemapXml(siteOrigin, routes, lastmod) {
  const entries = routes
    .map((route) => {
      const loc = `${siteOrigin}${route.path}`;
      return `  <url>
    <loc>${escapeHtmlText(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${escapeHtmlText(route.changefreq || 'monthly')}</changefreq>
    <priority>${escapeHtmlText(route.priority || '0.7')}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function ensureStaticAssetCopied(fileName) {
  const src = path.join(PUBLIC_DIR, fileName);
  const dest = path.join(DIST_DIR, fileName);
  if (fs.existsSync(src) && !fs.existsSync(dest)) {
    fs.copyFileSync(src, dest);
  }
}

function run() {
  const metaConfig = JSON.parse(fs.readFileSync(META_PATH, 'utf8'));
  const templateHtml = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');
  const todayIso = new Date().toISOString().slice(0, 10);

  if (!Array.isArray(metaConfig.routes) || metaConfig.routes.length === 0) {
    throw new Error('routesMeta.json contains no routes.');
  }

  for (const route of metaConfig.routes) {
    if (!route.path.startsWith('/') || !route.path.endsWith('/')) {
      throw new Error(`Route path must start and end with '/': ${route.path}`);
    }
    const rendered = renderRouteHtml(templateHtml, metaConfig, route);
    const outDir =
      route.path === '/' ? DIST_DIR : path.join(DIST_DIR, route.path.slice(1, -1));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), rendered, 'utf8');
  }

  // Write sitemap.xml to both public/ and dist/
  const sitemapXml = buildSitemapXml(metaConfig.siteOrigin, metaConfig.routes, todayIso);
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

  // Ensure key verification and SEO static files exist in dist/
  ensureStaticAssetCopied('googledd27c875dd2fdf23.html');
  ensureStaticAssetCopied('robots.txt');
  ensureStaticAssetCopied('llms.txt');

  console.log(
    `[prerender] Generated ${metaConfig.routes.length} static HTML pages and wrote public/sitemap.xml + dist/sitemap.xml (lastmod=${todayIso}).`
  );
}

run();
