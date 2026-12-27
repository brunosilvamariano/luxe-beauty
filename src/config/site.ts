const configuredUrl =
  process.env.SITE_URL || 'https://higienizacaofritz.com.br';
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
  title: 'Luxe Beauty | Cílios, sobrancelhas e epilação em Joinville',
  description:
    'Cílios, design de sobrancelhas e epilação com cera em Joinville com Janice, da Luxe Beauty. Consulte os serviços e agende seu horário.',
  indexable:
    process.env.VERCEL_ENV !== 'preview' &&
    (!process.env.SITE_INDEXABLE || process.env.SITE_INDEXABLE === 'true'),
};
