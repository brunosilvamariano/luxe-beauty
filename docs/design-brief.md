# Refinamento delicado da Nice / Luxe Beauty

Pedido atual: substituir números do menu por ícones de biblioteca, restaurar a faixa animada de serviços da versão aprovada, recolocar o pequeno título Serviços abaixo do hero, melhorar os ícones dos títulos, retirar os fundos azulados e tornar o FAQ mais leve. Preservar fontes, identidade Luxe Beauty, header fixo, fotografia, navegação, conteúdo local e destinos externos em nova aba.

Direção: branco porcelana e rosé muito suave nos fundos, contraste de texto em cinza fosco e detalhes em rosa queimado. Manter a paleta de acentos solicitada. Sobre com fundo claro quente; avaliações em cartões brancos com contorno suave sobre um rosé quase neutro; FAQ em branco porcelana, linhas finas, sem blocos numerados e perguntas menores com peso moderado. Não criar novas fontes nem destacar palavras com cápsulas de fundo.

Ícones: lucide-react 1.96.0, biblioteca solicitada pelo usuário, com peer compatível com React 19.3.0 consultado no npm. Importações nomeadas, SVGs empacotados localmente, traço 1.5 e acessibilidade decorativa. Cada item do menu recebe um ícone correspondente; títulos e controles usam a mesma família. Ícones oficiais de marcas permanecem próprios.

Restaurar ServiceMarquee e seu loop a partir da versão anterior aprovada, com radial e cores da imagem de referência, pausa explícita, teclado e alternativa estática para movimento reduzido. Substituir o bloco StudioLocation por essa faixa; endereço e abrangência permanecem no Sobre, no FAQ e no rodapé, além do SEO.

Cookies: o usuário confirmou painel com Aceitar, Recusar e Personalizar. Nenhuma integração opcional está ativa. O painel deve informar isso com clareza; ações aceitam apenas categorias realmente disponíveis, sem criar autorização futura. Personalizar mostra categorias indisponíveis desativadas e permite salvar. Uma configuração futura invalida a preferência e exige nova decisão. Preservar bloqueio prévio, recusa, revogação e armazenamento validado. Retirar o botão Entendi. Não ligar ferramentas de medição.

Validar menu e pequenos títulos, FAQ por teclado e toque, consentimento inicial/personalização/recusa, faixa em movimento e estática, cores e quebras em desktop e celular. Executar check, testes, build e auditoria HTTP; publicar no repositório e confirmar a atualização no domínio atual.

## Ampliação do cabeçalho e galeria

Novo pedido: aumentar um pouco a logo e os links fixos e substituir integralmente Como funciona por uma galeria de serviços. Logo desktop185px/mobile130px e navegação desktop16px, com validação na menor largura do menu horizontal. Preservar o limite lateral do fundo e o CTA com telefone. A galeria usa seis fotografias reais: cinco obtidas das publicações do Instagram informado pelo proprietário e uma já disponível na biblioteca. Grade de três colunas no desktop e duas no mobile, com fotos mais altas no celular. Fontes e publicações documentadas em fontes-galeria.md. Fundo branco com radial rosa discreto, seguindo hero e serviços. Ampliar em diálogo nativo com imagem sem corte, anterior/próxima, Escape e retorno de foco. Remover o processo e suas regras de pin/scroll; navegação passa a Galeria. Manter compatibilidade da âncora antiga sem reintroduzir a seção removida. Não criar imagens ou resultados de atendimento.

## Capa de compartilhamento

Usar integralmente a imagem Studio_Showcase_1798401399260.png enviada pelo proprietário como capa ao compartilhar o link. Copiar o PNG original para o recurso social existente, sem recortar, recriar tipografia ou alterar o hero do site. Dimensões originais 3840 × 1778 e arquivo de aproximadamente 2,27 MB. Open Graph e Twitter usam a mesma imagem local, com largura, altura, tipo e descrição coerentes. Sitemap e dados estruturados acompanham o recurso centralizado. A importação estática gera nova URL com hash após a troca. Validar tags no HTML inicial, arquivo público e dimensões reais, além do build e publicação. A composição da miniatura e o cache final são controlados pelos aplicativos de compartilhamento.

## FAQ editorial e continuidade dos fundos

Pedido: FAQ mais delicado e premium; demais seções com as cores do hero e dos serviços, preservando a faixa marquee e o contato anterior ao rodapé. Manter as fontes locais e o conteúdo real. Composição do FAQ em duas colunas no desktop: apresentação e contato à esquerda, perguntas em cartões discretos à direita; no celular, sequência natural em uma coluna. Sem números nem círculos decorativos nos controles. Perguntas menores com peso moderado, traço fino de abrir/fechar, bordas suaves e resposta em fundo rosé quase branco. Preservar details/summary nativos, um item aberto por vez, teclado e foco visível.

Centralizar branco e radiais rosé nas cores já existentes da abertura. Sobre, galeria, avaliações, FAQ e rodapé passam a essa família; remover o cinza azulado do painel do retrato. Não alterar cores do hero, serviços, marquee ou contato. Nenhuma nova dependência ou mudança de arquitetura: editar os componentes e CSS existentes e os tokens. Validar composição, toque/teclado, respostas longas, largura 320px e desktop, além das cores computadas e das exceções preservadas.

## Compartilhamento leve, silhueta e marquee simplificado

O proprietário informou que a imagem continua ausente no WhatsApp. Investigar o HTML inicial, disponibilidade pública e peso da capa, sem atribuir o problema apenas a cache. A capa anterior é o PNG original de 2,27 MB; preparar uma versão de distribuição leve em JPEG, com a mesma composição integral sobre branco, proporção social 1200 × 630 e sem cortar texto ou fotografias. Usar importação local e dimensões/tipo reais em todos os metadados, sitemap e JSON-LD; conferir a leitura por clientes de compartilhamento. Não afirmar que o WhatsApp exibiu a prévia sem observar o aplicativo.

Retrato: o proprietário esclareceu a referência: painel retangular branco atrás da fotografia transparente, com a cabeça ultrapassando o topo do painel e sombra suave na base. Retirar o contorno de silhueta acrescentado. Manter uma única imagem original da Janice, sem recriar seus traços. O painel existente recebe fundo branco sólido, borda discreta e sombra; preservar proporções e posicionamento da fotografia.

Marquee: retirar o título Luxe Beauty · Nossos serviços, aumentar moderadamente o texto dos três serviços e substituir ondas por ícones Lucide coerentes com cílios, sobrancelhas e epilação. Manter radial escuro, repetição contínua, pausa e alternativa estática para movimento reduzido. Usar os arquivos existentes; único novo recurso é a capa JPEG otimizada em src/assets/images/shared/luxe-beauty, no lugar da referência ativa ao PNG. Nenhuma nova dependência.
