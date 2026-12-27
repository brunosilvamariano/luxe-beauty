const assert = require('node:assert/strict');
const sharp = require('sharp');
const base = (process.argv[2] || 'http://localhost:3000').replace(/\/+$/, '');
async function audit() {
  const page = await fetch(base);
  assert.equal(page.status, 200);
  const html = await page.text();
  const headEnd = html.indexOf('</head>');
  assert.ok(headEnd > 0, 'HEAD presente no HTML inicial');
  const head = html.slice(0, headEnd);
  assert.ok(
    Buffer.byteLength(head) < 300000,
    'HEAD dentro dos primeiros 300 KB',
  );
  for (const property of ['og:title', 'og:description', 'og:url', 'og:image']) {
    assert.ok(
      head.includes(`property="${property}"`),
      `${property} presente no HEAD`,
    );
  }
  for (const id of [
    'inicio',
    'servicos',
    'sobre',
    'conexoes',
    'galeria',
    'avaliacoes',
    'duvidas',
    'contato',
  ]) {
    assert.ok(html.includes(`id="${id}"`), `Seção ausente: ${id}`);
  }
  assert.match(html, /5547988371308/);
  assert.match(html, /Luxe Beauty/);
  assert.match(html, /Boehmerwald/);
  assert.doesNotMatch(
    html,
    /higieniza|impermeabiliza|estofado|gerad[oa] por (?:IA|inteligência artificial)|criad[oa] por (?:IA|inteligência artificial)/i,
  );
  assert.equal((html.match(/<h1\b/g) || []).length, 1, 'H1 único');
  assert.equal(
    (html.match(/<main\b/g) || []).length,
    1,
    'Conteúdo principal único',
  );
  assert.match(html, /<html[^>]*lang="pt-BR"/);
  for (const image of html.match(/<img\b[^>]*>/g) || []) {
    assert.match(image, /\balt="[^"]*"/, 'Imagem sem atributo alt');
  }
  const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g), (match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'IDs únicos');
  for (const match of html.matchAll(
    /\baria-(?:labelledby|describedby|controls)="([^"]+)"/g,
  )) {
    for (const id of match[1].split(/\s+/))
      assert.ok(ids.includes(id), `Referência ARIA ausente: ${id}`);
  }
  const meta = (name) => {
    const tag = (html.match(/<meta\b[^>]*>/g) || []).find(
      (item) =>
        item.includes(`name="${name}"`) || item.includes(`property="${name}"`),
    );
    assert.ok(tag, `Metatag ausente: ${name}`);
    return tag.match(/\bcontent="([^"]*)"/)[1];
  };
  const canonical = (html.match(/<link\b[^>]*>/g) || []).find((tag) =>
    tag.includes('rel="canonical"'),
  );
  assert.ok(canonical, 'Canonical presente');
  const canonicalUrl = new URL(canonical.match(/href="([^"]+)"/)[1]);
  assert.equal(canonicalUrl.protocol, 'https:');
  assert.equal(
    canonicalUrl.origin,
    new URL(process.env.SITE_URL || 'https://luxebeauty-bice.vercel.app')
      .origin,
  );
  assert.equal(canonicalUrl.pathname, '/');
  assert.match(meta('description'), /Joinville/);
  assert.match(meta('keywords'), /Boehmerwald/);
  for (const tag of html.match(/<a\b[^>]*>/g) || []) {
    if (/href="https?:\/\//.test(tag)) {
      assert.match(
        tag,
        /target="_blank"/,
        `Destino externo deve abrir em nova aba: ${tag}`,
      );
      assert.match(
        tag,
        /rel="[^"]*noopener[^"]*noreferrer[^"]*"/,
        'Destino externo precisa de proteção rel',
      );
    }
  }
  assert.equal(meta('og:locale'), 'pt_BR');
  assert.equal(meta('og:type'), 'website');
  assert.equal(meta('twitter:card'), 'summary_large_image');
  const social = meta('og:image');
  assert.equal(meta('twitter:image'), social);
  const socialWidth = Number(meta('og:image:width'));
  const socialHeight = Number(meta('og:image:height'));
  assert.ok(socialWidth >= 1200 && socialHeight >= 630);
  assert.ok(meta('og:image:alt').length > 0);
  assert.match(meta('googlebot'), /max-image-preview:large/);
  const graph = Array.from(
    html.matchAll(
      /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
    ),
    (match) => JSON.parse(match[1]),
  ).flatMap((item) => item['@graph'] || [item]);
  const business = graph.find((item) => item['@type'] === 'BeautySalon');
  const website = graph.find((item) => item['@type'] === 'WebSite');
  const webPage = graph.find((item) => item['@type'] === 'WebPage');
  assert.ok(business && website && webPage, 'Entidades estruturadas presentes');
  assert.equal(business.image, social);
  assert.equal(business.telephone, '+5547988371308');
  assert.equal(business.address.addressLocality, 'Joinville');
  assert.match(business.address.streetAddress, /Boehmerwald/);
  assert.deepEqual(
    business.areaServed.map((area) => area.name),
    ['Joinville', 'Boehmerwald'],
  );
  assert.equal(webPage.primaryImageOfPage.url, social);
  assert.equal(webPage.mainEntity['@id'], business['@id']);
  assert.equal(webPage.isPartOf['@id'], website['@id']);
  const asset = await fetch(new URL(new URL(social).pathname, base));
  assert.equal(asset.status, 200, 'Imagem de compartilhamento acessível');
  assert.match(asset.headers.get('content-type'), /image\/jpeg/);
  const imageBytes = Buffer.from(await asset.arrayBuffer());
  assert.ok(imageBytes.length < 600000, 'Capa abaixo de 600 KB para WhatsApp');
  const imageMetadata = await sharp(imageBytes).metadata();
  assert.equal(imageMetadata.format, 'jpeg');
  assert.equal(imageMetadata.width, socialWidth, 'Largura real da capa');
  assert.equal(imageMetadata.height, socialHeight, 'Altura real da capa');
  const redirect = await fetch(`${base}/servicos`, { redirect: 'manual' });
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get('location'), '/#servicos');
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  assert.equal((sitemap.match(/<url>/g) || []).length, 1);
  assert.ok(
    sitemap.includes(`<image:loc>${social}</image:loc>`),
    'Imagem no sitemap',
  );
  const robots = await (await fetch(`${base}/robots.txt`)).text();
  assert.match(robots, /Allow: \/\s/);
  assert.ok(
    robots.includes(`${canonicalUrl.origin}/sitemap.xml`),
    'Sitemap informado no robots',
  );
  console.log(
    'Nice / Luxe Beauty: seções, H1, alt, IDs/ARIA, canonical, metatags, imagem, JSON-LD, redirecionamento e sitemap verificados.',
  );
}
audit().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
