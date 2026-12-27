/** URLs antigas encaminham para os conteúdos atuais da Luxe Beauty. */
export const legacyRedirects = [
  { source: '/servicos', destination: '/#servicos', permanent: true },
  { source: '/sobre', destination: '/#sobre-a-luxe-beauty', permanent: true },
  {
    source: '/projetos/:path*',
    destination: '/#servicos',
    permanent: true,
  },
  { source: '/contato', destination: '/#contato', permanent: true },
  { source: '/blog/:path*', destination: '/#duvidas', permanent: true },
  { source: '/informacoes/:path*', destination: '/', permanent: true },
];
