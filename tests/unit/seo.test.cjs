const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadTs } = require('./helpers/load-ts.cjs');
const siteModule = loadTs('src/config/site.ts', {
  globals: { process: { env: {} } },
});
const image = { src: '/social-share.png', width: 1200, height: 630 };
const metadata = (env = {}, site = siteModule) =>
  loadTs('src/config/metadata.ts', {
    globals: { process: { env } },
    modules: {
      './site': site,
      '@/assets/images/shared/luxe-beauty/social-share-whatsapp.jpg': {
        default: image,
      },
    },
  }).siteMetadata;

test('SEO utiliza a identidade e o endereço público confirmados', () => {
  const m = metadata();
  assert.equal(m.metadataBase.origin, 'https://luxebeauty-bice.vercel.app');
  assert.equal(m.alternates.canonical, '/');
  assert.match(m.title.default, /Luxe Beauty.*Joinville/);
  assert.match(m.description, /Boehmerwald/);
  assert.ok(m.keywords.includes('extensão de cílios em Joinville'));
  assert.ok(m.keywords.includes('sobrancelhas no Boehmerwald'));
  assert.equal(m.openGraph.locale, 'pt_BR');
  assert.equal(m.openGraph.images[0].width, 1200);
  assert.equal(m.twitter.images[0].url, m.openGraph.images[0].url);
  assert.equal(m.verification.google, undefined);
});

test('troca de domínio se propaga aos metadados e preview impede indexação', () => {
  const replacement = loadTs('src/config/site.ts', {
    globals: {
      process: {
        env: { SITE_URL: 'https://example.com', VERCEL_ENV: 'preview' },
      },
    },
  });
  const m = metadata({}, replacement);
  assert.equal(m.metadataBase.origin, 'https://example.com');
  assert.equal(m.robots.index, false);
  assert.equal(m.robots.googleBot.index, false);
});
