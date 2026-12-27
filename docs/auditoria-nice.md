# Auditoria Nice / Luxe Beauty

## Escopo

Revisão da árvore atual do repositório, configuração, conteúdo público, recursos locais, metadados, links, privacidade e dependências. Atendimento confirmado pelo proprietário: Joinville, Boehmerwald e bairros próximos. Origem pública atual: https://luxebeauty-bice.vercel.app.

## Correções aplicadas

- Removidos imagens, avaliações, retratos, componentes, faixas, capas e textos do negócio anterior. Apresentação da Janice organizada em home/about e imagens em pages/home/about.
- Pacote, documentação e instruções locais atualizados para Nice / Luxe Beauty. Eventos e armazenamento de privacidade usam identidade própria.
- Removida a faixa escura repetitiva. A nova seção de localização usa gelo, radial discreto, tipografia editorial e endereço real com acesso ao mapa.
- Rodapé com Uma ideia da e a logo completa Clarideias Digitais da biblioteca local do proprietário. WhatsApp flutuante oculto quando a base do rodapé está visível, evitando sobrepor a assinatura.
- WhatsApp, Instagram, Google Maps, avaliações e assinatura abrem em nova aba com noopener noreferrer. A navegação interna continua pelas seções.
- Título, descrição e termos locais revisados. Canonical, Open Graph, Twitter, sitemap e JSON-LD apontam para a origem confirmada.
- Grafo BeautySalon, WebSite e WebPage com telefone, endereço e serviços reais. Abrangência limitada a Joinville e Boehmerwald; a comunicação também menciona bairros próximos, sem inventar nomes, preços ou horários de funcionamento.
- Textos alternativos descrevem o conteúdo das imagens sem referências à conversa de implementação. Não há avisos promocionais sobre origem automatizada de imagens na interface.

## SEO

Os termos principais são extensão de cílios, design de sobrancelhas e epilação com cera em Joinville/Boehmerwald. Foram usados em conteúdo e descrição sem repetição excessiva. Meta keywords foi incluída a pedido do proprietário; [o Google informa que essa tag não influencia sua indexação ou classificação](https://developers.google.com/search/docs/crawling-indexing/special-tags). A estrutura local segue as [orientações de dados de negócio do Google](https://developers.google.com/search/docs/appearance/structured-data/local-business), somente com informações disponíveis.

Search Console e verificação Meta continuam opcionais, aguardando valores reais das contas do proprietário. Previews e SITE_INDEXABLE=false recebem noindex. Uma futura troca de domínio deve ser feita em SITE_URL, seguida de novo build.

## Validações

A auditoria HTTP do servidor local verificou seções, H1 único, alt, IDs/ARIA, canonical, descrições, Open Graph/Twitter, imagem social acessível, grafo estruturado, redirecionamentos, robots, sitemap e destinos externos em nova aba. Os 36 testes unitários passaram, incluindo os casos de SEO e abrangência local.

Inspeção de navegador em 1440 px e 320 px: localização legível, assinatura completa sem corte, nenhum overflow horizontal ou imagem quebrada, política da Luxe Beauty abrindo corretamente. Todos os 36 links externos renderizados possuíam target _blank e rel noopener noreferrer. Nenhum erro de console foi observado na sessão de validação.

## Dependências

Atualizado Next.js de 16.3.8 para 16.5.3 e semver transitivo para 7.8.6, com compatibilidade de Node 22.22.2 e React 19.3.0 conferida no registro. npm audit após a instalação retornou zero vulnerabilidades conhecidas nesta consulta. Os alertas foram conferidos nas fontes: [Next.js](https://github.com/advisories/GHSA-2464-fhr4-w9xw) e [semver](https://github.com/advisories/GHSA-rfgr-cjwv-66j6). O build de produção com Next.js 16.5.3 concluiu sem erros, gerando a página estática e as rotas de metadados. A auditoria HTTP também passou no servidor de produção local, na porta 3001.
