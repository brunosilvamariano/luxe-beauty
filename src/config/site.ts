const configuredUrl =
  process.env.SITE_URL?.trim() || 'https://luxebeauty-bice.vercel.app';
const url = new URL(configuredUrl);
if (
  url.protocol !== 'https:' ||
  url.username ||
  url.password ||
  url.search ||
  url.hash ||
  url.pathname !== '/'
) {
  throw new Error(
    'SITE_URL deve ser a origem HTTPS do site, sem caminho, credenciais ou parâmetros.',
  );
}

export const site = {
  name: 'Luxe Beauty — Janice',
  url: url.origin,
  title: 'Luxe Beauty | Cílios e sobrancelhas em Joinville',
  description:
    'Extensão de cílios, design de sobrancelhas e epilação com Janice no Boehmerwald, em Joinville. Atendimento com horário marcado. Agende pelo WhatsApp.',
  keywords: [
    'Luxe Beauty',
    'Janice',
    'extensão de cílios em Joinville',
    'design de sobrancelhas em Joinville',
    'epilação com cera em Joinville',
    'cílios no Boehmerwald',
    'sobrancelhas no Boehmerwald',
  ],
  indexable:
    process.env.VERCEL_ENV !== 'preview' &&
    (!process.env.SITE_INDEXABLE || process.env.SITE_INDEXABLE === 'true'),
};
