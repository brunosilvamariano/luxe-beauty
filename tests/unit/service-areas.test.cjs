const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loadTs } = require('./helpers/load-ts.cjs');
const { serviceAreas, serviceAreaNames, localAttendance } = loadTs(
  'src/content/service-areas.ts',
);

test('abrangência local contém apenas a cidade e o bairro confirmados', () => {
  assert.deepEqual(Array.from(serviceAreaNames), ['Joinville', 'Boehmerwald']);
  assert.equal(new Set(serviceAreas.map(({ id }) => id)).size, 2);
  assert.equal(localAttendance.city, 'Joinville');
  assert.equal(localAttendance.neighborhood, 'Boehmerwald');
  assert.match(localAttendance.description, /bairros próximos/);
});

test('FAQ usa endereço e abrangência da Luxe Beauty sem inventar outras localidades', () => {
  const contactModule = loadTs('src/config/contact.ts');
  const { contact } = contactModule;
  const { faqItems } = loadTs('src/sections/home/faq/faq.content.ts', {
    modules: { '@/config/contact': contactModule },
  });
  const location = faqItems.find(({ id }) => id === 'localizacao');
  assert.equal(location.href, contact.mapsUrl);
  for (const value of Object.values(contact.address))
    assert.ok(location.answer.includes(value), value);
  assert.match(location.answer, /bairros próximos/);
  assert.match(location.answer, /horário marcado/);
});
