const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadTs } = require('./helpers/load-ts.cjs');
const areasModule = loadTs('src/content/service-areas.ts');
const { serviceAreas, serviceAreaNames } = areasModule;

test('cadastro legado preserva as sete cidades, sem IDs repetidos', () => {
  assert.deepEqual(Array.from(serviceAreaNames), [
    'Joinville',
    'Itapoá',
    'São Francisco do Sul',
    'Balneário Barra do Sul',
    'Barra Velha',
    'Balneário Piçarras',
    'Balneário Camboriú',
  ]);
  assert.equal(new Set(serviceAreas.map(({ id }) => id)).size, 7);
});

test('FAQ usa o endereço da Luxe Beauty sem anunciar cidades do cadastro legado', () => {
  const contactModule = loadTs('src/config/contact.ts');
  const { contact } = contactModule;
  const { faqItems } = loadTs('src/sections/home/faq/faq.content.ts', {
    modules: { '@/config/contact': contactModule },
  });
  const location = faqItems.find(({ id }) => id === 'localizacao');
  assert.equal(location.href, contact.mapsUrl);
  for (const value of Object.values(contact.address)) {
    assert.ok(location.answer.includes(value), value);
  }
  const text = faqItems.map(({ answer }) => answer).join(' ');
  for (const name of serviceAreaNames.filter(
    (name) => name !== contact.address.city,
  )) {
    assert.equal(text.includes(name), false, name);
  }
  assert.doesNotMatch(text, /Fritz|estofado|impermeabilização/i);
});
