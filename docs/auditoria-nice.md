# Auditoria Nice / Luxe Beauty

## Escopo

Revisão da árvore atual do repositório, configuração, conteúdo público, recursos locais, metadados, links, privacidade e dependências. Atendimento confirmado pelo proprietário: Joinville, Boehmerwald e bairros próximos. Origem pública atual: https://luxebeauty-bice.vercel.app.

## Correções aplicadas

- Removidos imagens, avaliações, retratos, componentes, faixas, capas e textos do negócio anterior. Apresentação da Janice organizada em home/about e imagens em pages/home/about.
- Pacote, documentação e instruções locais atualizados para Nice / Luxe Beauty. Eventos e armazenamento de privacidade usam identidade própria.
- No refinamento posterior solicitado pelo proprietário, a faixa radial de serviços foi restaurada. O contexto local permanece no Sobre, FAQ, rodapé e SEO.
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

Inspeção de navegador em 1440 px e 320 px: atendimento local legível, assinatura completa sem corte, nenhum overflow horizontal ou imagem quebrada, política da Luxe Beauty abrindo corretamente. Todos os links externos renderizados possuíam target _blank e rel noopener noreferrer. Nenhum erro de console foi observado na sessão de validação.

## Dependências

Atualizado Next.js de 16.3.8 para 16.5.3 e semver transitivo para 7.8.6, com compatibilidade de Node 22.22.2 e React 19.3.0 conferida no registro. npm audit após a instalação retornou zero vulnerabilidades conhecidas nesta consulta. Os alertas foram conferidos nas fontes: [Next.js](https://github.com/advisories/GHSA-2464-fhr4-w9xw) e [semver](https://github.com/advisories/GHSA-rfgr-cjwv-66j6). O build de produção com Next.js 16.5.3 concluiu sem erros, gerando a página estática e as rotas de metadados. A auditoria HTTP também passou no servidor de produção local, na porta 3001.

## Refinamento do menu e da galeria

Logo ampliada para 185px no desktop e 130px no celular; navegação horizontal com 16px e menu de abertura com ícones Lucide. O pequeno título Serviços e a faixa radial animada foram restaurados. Fundos azulados substituídos por porcelana e rosé muito suave; FAQ sem blocos numerados, com linhas delicadas e perguntas de peso moderado. Cookies passam a Aceitar, Recusar e Personalizar, preservando categorias opcionais indisponíveis desativadas e sem carregar rastreadores.

Como funciona foi substituído por uma galeria com seis fotos reais, cinco obtidas das publicações do Instagram informado pelo proprietário. Arquivos e fontes em fontes-galeria.md. Inspeção de navegador em 1280px, 1100px e 320px: header sem sobreposição, grade sem overflow horizontal, ampliação com imagem sem corte, anterior/próxima, ciclo completo das seis fotos, Escape e retorno de foco funcionando. A âncora antiga continua levando à galeria. Nenhum erro de console observado nessa sessão.

O refinamento passou por npm run check, os 36 testes unitários, build de produção e auditorias HTTP nas portas 3000 e 3001. O painel inicial apresentou as três ações e a personalização manteve ambas as categorias opcionais desativadas; a recusa fechou o painel e nenhuma origem de script externa foi carregada. Ampliação da galeria também conferida no servidor compilado. npm audit de produção retornou zero vulnerabilidades conhecidas.
