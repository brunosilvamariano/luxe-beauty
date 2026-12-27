# Abertura do menu pelo botão

O botão de duas linhas deve abrir a navegação também no hero, sem depender da inicialização dos efeitos de rolagem. No componente Header existente, controlar abertura, aria-expanded, rótulo e inert com estado React e evento onClick. Preservar a aparência atual e o header fixo após o hero; manter fechamento pelo próprio botão, Escape, clique externo, links e troca de modo do header. O coordenador de rolagem apenas solicita fechamento, sem manter estado paralelo do menu. Validar clique e teclado no início desktop e no mobile, menu fixo mobile e navegação entre seções. Sem novos arquivos ou dependências.

# Refinamento do menu, títulos e avaliações

Encostar o header fixo no topo, mantendo os limites laterais medidos do hero e a entrada suave. Adicionar ação de agendamento pelo WhatsApp com ícone linear de telefone e o número confirmado +55 47 98837-1308 visível; manter logo e links no desktop e acomodar a ação em segunda linha no celular, sem comprimir o número nem esconder o menu. Considerar a altura da barra nas âncoras. Remover as cápsulas de fundo atrás das palavras dos títulos, preservando fontes e cores do texto. Trocar os cílios dos pequenos títulos por ícones lineares próprios: identificação no Sobre e calendário no Como funciona; preservar o selo Google como indicação da fonte real. Cards de avaliações com fundo gelo e contorno suave, distinguíveis da seção branca; conteúdo e carrossel preservados. Validar topo sem folga, CTA/número, encaixe desktop/mobile, âncoras, títulos e carrossel. Sem dependências ou mudanças de arquitetura.

# Cabeçalho fixo após o hero, alinhado aos textos laterais

Pedido: ao sair do home, mostrar suavemente um header fixo com links das seções; limitar a largura do fundo às bordas externas dos textos verticais do hero, sem faixa de ponta a ponta. Manter marca e menu inicial, paleta, fontes e composição do hero. Preservar a altura original do header no fluxo para evitar salto ao fixar o conteúdo interno. Desktop a partir de1100px com navegação visível de Serviços/Sobre/Como funciona/Avaliações/Dúvidas/Contato; larguras menores usam o menu existente, com Escape, foco e fechamento por link preservados. No mobile só fixar ao sair do hero, substituindo o gatilho anterior de20px de scroll. Reutilizar as medidas reais já coletadas dos textos verticais e margem de20px no celular. Entrada suave e versão sem movimento; link ativo com aria-current. Validar transição descida/subida, limites do fundo, âncoras, menu mobile, resize e ausência de salto/overflow. Sem dependências ou arquitetura nova.

# Correção do comportamento da galeria final

O usuário apontou diferença funcional em relação à Virallhub. Comparação ao vivo: a referência desloca a faixa continuamente para a esquerda, aproximadamente8% da largura visível por segundo; na Nice a duração fixa100s deixava a faixa mais lenta e a regra hover/focus interrompia toda a seção. Medir o grupo repetido e o viewport com ResizeObserver no componente existente para calcular duração proporcional, sem bibliotecas novas. Remover pausa automática por hover/foco, preservando pausa explícita e movimento reduzido. Trocar as elipses rasas por máscaras SVG próprias, com profundidade proporcional à largura da seção, aproximando o recorte curvo da referência. Manter fontes, paleta, tamanho das fotos, CTA e layout das outras seções. A referência usa vídeos; somente fotos locais reais estão disponíveis, sem incorporar vídeos de terceiros ou fabricar movimento dentro das imagens. Validar deslocamento com/sem hover, pausa/retomada, continuidade ao completar o ciclo, redimensionamento e versão estática.

# Títulos e FAQ no estilo Clarideias

Referência explícita: https://clarideiasdigital.vercel.app/ e capturas do usuário. Retirar as linhas entre seções, especialmente Hero/Serviços, sem retirar separadores internos úteis do FAQ. Substituir selos flutuantes Serviços/Dúvidas por destaque rosa sob palavras do próprio título. Preservar as fontes locais da Nice e a paleta rosa/gelo/grafite já confirmada; não importar tipografia ou amarelo da Clarideias. Remover quebras br e linhas de texto rígidas dos títulos ativos de Serviços, Sobre, Processo e Avaliações; permitir quebra natural nas colunas existentes. Hero e nova seção final Virallhub preservados. FAQ com cabeçalho à esquerda, CTA à direita no desktop, lista numerada01–06, linhas finas e sinal de mais sem círculos, conforme referência. Sem painel rosa externo nem cards empilhados. Todas as perguntas inicialmente fechadas; manter o accordion nativo, foco/teclado e link WhatsApp na resposta de agendamento. Validar320/390/425/768/1440px, quebras e alturas sem cortes. Sem arquitetura ou dependências novas.

# Paleta feminina confirmada e contato Virallhub

O usuário forneceu a paleta exata #ffaec6, #d587a1, #ab607b, #803a55 e #56132f e aprovou a qualidade da direção clean, pedindo mais feminilidade, gelo, cinza fosco escuro e radiais elegantes em algumas seções. Aplicar as cinco cores em papéis distintos de realce; textos em grafite e bases claras alternadas, sem tingir tudo de rosa. Sobre em gelo com radial rosa discreto, processo rosado muito claro, avaliações brancas, FAQ gelo com painel blush, rodapé gelo/cinza. Preservar fontes e ajustes de espaços.

Substituir somente a seção #contato acima do footer pela composição inspecionada de https://virallhub.webflow.io/: superfície cinza fosco escura, introdução centralizada, faixa contínua horizontal de fotos reais com máscara curva superior/inferior e CTA abaixo. Usar os trabalhos reais locais existentes; a referência contém vídeos de terceiros que não serão incorporados por não serem material da Janice. Galeria de fotos com pausa acessível e versão estática para movimento reduzido. Manter CTA WhatsApp e dados reais; mapa/endereço seguem no footer. Esta seção ganha a altura necessária à composição pedida, substituindo o alvo anterior do Fritz somente no contato. Sem novas dependências ou mudanças de arquitetura.

# Correção de direção: clean com seções distintas

O usuário rejeitou explicitamente o resultado mineral/bege por falta de limpeza e diferenciação. Substituir por branco puro e grafite azulado, alternando fundos azul gelo no About, lavanda clara no processo, branco em Serviços/Avaliações/FAQ e cinza azulado muito claro no rodapé. Marquee azul profundo com radial azul discreto; painel FAQ azul claro com cards brancos. Sem beige/bronze nem fundos repetidos em sequência. Tokens de superfície específicos para cada seção, com alturas, espaços e fontes preservados. Esta direção substitui a mineral anterior.

# Direção mineral e auditoria dos vazios no mobile

O usuário pediu cores premium/elegantes sem associação ao nicho e conferência dos espaços contra Fritz. Direção escolhida: marfim mineral #f7f5f0, grafite quente #30312d, pedra #e9e6de e bronze desaturado #8c7350 apenas em detalhes. Textos escuros, secundário #66635c; ações grafite com texto branco. Radiais neutros sutis. Preservar fontes, fotografias, conteúdo e composição do hero. Substituir a paleta rosa/vinho nos tokens, símbolos locais e themeColor. Não recolorir Google, WhatsApp ou Instagram oficiais. Validar contraste computado dos textos sobre superfícies e dos botões.

A comparação mobile320/390/425 mostrou sobras no fim de Serviços, Processo e rodapé por alturas mínimas copiadas de conteúdo mais longo. Preservar os alvos de altura e redistribuir a sobra: fotos um pouco mais encorpadas nos cards, intervalo regular entre etapas com linha conectada e área da assinatura do rodapé flexível com base no final. Evitar faixas vazias depois do conteúdo, mantendo margens próximas às da referência. FAQ continua expandindo sem corte.

# Alturas das seções alinhadas ao Fritz

Pedido: preservar integralmente o hero e alinhar a altura das demais seções à referência publicada. Medidas reais em 1440px: Serviços965, Sobre832, faixa103, Processo581, Avaliações869, FAQ774, Contato680 e rodapé842px. Em390px: Serviços1875, Sobre1070, faixa103, Processo1295, Avaliações1039, FAQ1087, Contato555 e rodapé941px. Restaurar respiros de116/75px onde apropriado, ajustar composição e usar alturas mínimas responsivas, nunca height fixa com corte. Preservar conteúdo, famílias, paleta, CTA, accordion e efeitos. FAQ centralizado mais compacto; sua altura pode crescer conforme resposta aberta ou zoom. Seção antes/depois ausente por falta de material estético real, não reintroduzir.

# Revisão da seção Como funciona

Usar a estrutura da captura Fritz como referência: título e introdução lado a lado no desktop, quatro etapas alinhadas com números e linha de progresso; adaptar integralmente ao atendimento presencial da Janice. Preservar fontes, rosa/vinho, CTA compartilhado e animação de progresso. Duas colunas no tablet e linha vertical no celular. Reduzir descrições sem inventar dados, eliminar a cascata de estilos legados e evitar a cena fixa quando não couber na tela.

# Ritmo entre seções, CTAs coerentes e marquee

Remover onda do About e usar divisões retas discretas. Compactar hero mobile retirando altura mínima de tela e reduzir espaçamentos somados. CTAs com mesma tipografia, vinho, cantos de 16px e ícone circular; contraste pérola no contato escuro. Faixa de serviços com LoopMarquee existente, radial rosa/vinho, topo arredondado, pausa e movimento reduzido. Preservar fontes, fotos, textos, âncoras e cena de rolagem do processo. Sem dependências ou arquitetura nova.

# Títulos editoriais, FAQ centralizado e hero mobile

Adaptar a composição das capturas Adion fornecidas pelo usuário: títulos em duas linhas com pequeno selo inclinado entre elas, nos Serviços e FAQ. Preservar as famílias locais atuais, os papéis tipográficos compartilhados e toda a paleta rosa antigo/vinho/pérola. FAQ em coluna central, introdução acima e perguntas em painel rosa suave com cards claros, mantendo textos, links, accordion nativo e teclado. Não copiar cores, fontes ou conteúdo da referência. No hero mobile, aumentar moderadamente o título e a altura das cinco fotos reais sem alargar o leque; ajustar a faixa de recorte para esconder o traço central do E com medidas proporcionais à fonte. Validar em 320, 375, 390 e 425px e desktop, sem overflow. Sem novas dependências ou mudanças de arquitetura.

# WhatsApp clicável na resposta de agendamento

Na pergunta Como agendar com a Janice?, transformar somente a palavra WhatsApp da resposta existente em link para o contato confirmado. Abrir novaaba noopener noreferrer, destaque vinho/sublinhado e foco visível. Não envolver a resposta ou o card em link, nem mudar textos, estrutura do accordion, outras respostas ou layout. Verificar que essa resposta contém somente um link com o texto WhatsApp.

# Faixa editorial de serviços e FAQ da Janice

Substituir a faixa de cidades do Fritz por apresentação editorial dos3serviços confirmados LuxeBeauty, com ícones existentes de biblioteca, vinho/pérola e tipografia atual. Sem cidades de atendimento não confirmadas, texto rolante duplicado ou alegações inventadas. Preservar o identificador #conexoes e os links internos. FAQ factual daJanice sobre serviços,agendamento,endereço,efeitos/valores/cuidados a consultar diretamente; não informar preços,durações,políticas ou orientações médicas não fornecidas. Substituir só os textos do processo ainda ligados à limpeza e retirar da composição a comparação de sofá sem apagar arquivos, pois não há antes/depois real estético. Corrigir âncoraantiga/sitemaprelacionados. Nenhuma mudança de arquitetura ou dependência. Conferir desktopmobile, accordion, links e ausência de conteúdo Fritz nofluxoativo.

# Contato, rodapé e progresso das avaliações

Atualizar contato e rodapé para Luxe Beauty/Janice, removendo imagens e textos Fritz nessas áreas. Preservar identidade rosa antigo/vinho/pérola e a composição atual. Usar três fotos reais dos trabalhos já enviadas no fundo do contato, com sobreposição vinho para legibilidade e paralaxe existente. Título curto em duas linhas, três serviços confirmados, WhatsApp5547988371308, Instagramluxebeauty_jv e endereço RuaAttílioVinotti81/Boehmerwald/JoinvilleSC89235-300 verificados noGoogle. Contatos, redes e mapa abrem novaaba. Rodapé com logo LuxeBeauty, palavra decorativa redimensionada para caber, créditoClarideias e controles de privacidade preservados. Ajustar somente identidade/contexto da política vinculada ao rodapé. Corrigir progresso do carrossel para contar7comentários reais e alcançar100% junto com o último card, emdesktopmobile. Verificar overflow, fotos, links e progresso, sem dados ou avaliações inventados.

# Avaliações reais e favicon Luxe Beauty

Pedido atual: favicon e comentários para a Luxe Beauty, com perfil Google e link de avaliação fornecidos pelo usuário. Perfil inspecionado em27/12/2026: Luxe Beauty, nota5,0,7 avaliações de5estrelas. Substituir integralmente as avaliações Fritz por7 entradas verificadas;6 têm texto e1 somente estrelas. Preservar nomes e textos como publicados, inclusive grafia, sem inventar ou atribuir depoimentos antigos à Janice. Avatares reais locais importados como módulos; links aos perfis públicos dos autores. Botão Avaliar a Luxe Beauty usa https://g.page/r/CaA-QUsjmDg7EAE/review e abre nova aba; GoogleMaps aponta ao CID4267327924287389344. Favicon, apple-icon, título e imagem social com símbolo Luxe Beauty. Atualizar dados estruturados relacionados, sem métricas falsas, domínio ou qualificações inventadas. Preservar layout e navegação do carrossel.

# Direção escolhida: rosa antigo, vinho profundo e pérola

Após rejeitar a direção verde/terrosa, o usuário escolheu explicitamente Rosa antigo, vinho profundo e pérola — elegante e feminino. Esta decisão substitui a direção botânica abaixo. Paleta: pérola #fffaf8, vinho #752e49 e profundo #421b2e, rosa antigo #bc8595, blush #edc4cf, About #f5e8ec. Sem verde na identidade. Manter a organização de superfícies, radiais delicados e borda orgânica; aplicar a família rosa/vinho a todos os tokens, logo e marcadores. Sem alterar layout ou conteúdo.

# Nova direção cromática: atelier botânico

Pedido explícito: pesquisar referências premium e refazer toda a paleta e divisões entre seções. Referências consultadas: Bellissima Beauty Salon, de Archana Kushwaha/Siteseva (https://dribbble.com/shots/27514164-Bellissima-Beauty-Salon-Luxury-Salon-Website-UI-Design-Moder), que combina sálvia e neutros quentes; Gem Media (https://www.gemmedia.com/blog/how-to-build-a-salon-website), que recomenda neutros suaves, respiro e contraste controlado para salões premium; Bamford Wellness Spa (https://www.bamford.com/wellness-spa-london), como referência de posicionamento de bem-estar. Adaptação própria, sem copiar identidade ou recursos externos.

Paleta: marfim #fbfaf7, verde profundo #304d40, sálvia #e6ede3, rosa argila #e8d1c8, bronze #a78c65. Texto verde carvão #243b31; secundário #626b61. Tokens semânticos para superfície do About, fundos de apoio, painéis e iluminação radial. Manter os aliases existentes para compatibilidade com as seções ainda não convertidas.

Ritmo de fundos: hero marfim com iluminação radial baixa atrás das fotos; serviços marfim limpo; About sálvia de ponta a ponta com uma borda orgânica preenchida na cor da seção e halo radial atrás do retrato; faixa intermediária verde profundo sem efeito metálico, textura ou sombra pesada; processo pedra clara; demais superfícies claras alternadas com radiais leves; contato verde profundo com halo sálvia discreto. Remover mistura bronze/ameixa e brilhos metálicos. Marca gráfica e ícones locais seguem a cor nova. Manter WhatsApp oficial reconhecível.

Não alterar conteúdo, fontes, medidas das colunas, cards, fotografias, navegação ou animações. Nenhuma dependência nova. Conferir desktop1920 e390 mobile, contraste de texto/ações, cores da borda SVG e pseudo-elementos de largura total, ausência de faixas laterais e overflow. Registrar fontes da pesquisa na entrega.

# Remoção das faixas laterais do About

O fundo de largura total do About estava atrás do fundo principal por causa de isolation:auto herdado da cascata antiga. Isolar o contexto de empilhamento em #sobre para manter o pseudo-elemento de fundo visível até as bordas da tela. Não mudar largura do conteúdo, ondas, fotografia, tipografia ou espaçamentos. Conferir especialmente 1920px, onde a seção interna tem max-width1264px, e celular.

# Correção da divisão ondulada do About

O usuário esclareceu: a mudança de fundo é somente no About, e as ondas devem formar a divisão entre as seções, não faixas decorativas cruzadas. Restaurar exatamente o fundo anterior de Serviços. A cor fica exclusivamente no About: champagne-100, um marfim champagne sutil, para a borda ondulada ser perceptível sem alterar o fundo anterior de Serviços. Substituir as duas fitas por uma borda SVG preenchida com a cor do About, ancorada no limite inferior de Serviços, com duas curvas largas e altura clamp. Sem traços, transparências ou movimento. Preservar foto, textos, cards e espaçamentos.

# Fundo contínuo e ondas entre Serviços e About

Pedido: usar o mesmo fundo marfim do hero e retirar o traço divisor. Serviços passa a usar --paper, como hero e fundo principal do About. Remover separador linear e inserir SVG decorativo de duas faixas curvas suaves em champagne e rosa seco, com altura clamp e largura fluida. Ondas absolutas na transição, sem alterar a altura, o padding ou as dimensões dos conteúdos. Sem animação, ícones ou dependências adicionais. Conferir desktop e mobile, ausência de transbordamento e conteúdo livre das ondas.

# Apresentação da Janice

Nome confirmado pelo usuário: Janice. Atualizar H2 para Prazer, sou Janice., apresentar a profissional em primeira pessoa e ajustar alt/contato direto. Preservar a correção de largura do título, identidade Luxe Beauty e demais dados confirmados. Não acrescentar qualificações ou histórico não informado.

# Título do About proporcional à coluna

Correção solicitada: o texto novo quebra o H2 em quatro linhas em certas larguras desktop. Preservar largura das colunas e dos parágrafos. Evitar balanceamento artificial das linhas do título; em desktop usar a largura real da coluna como limite de escala (9cqi, limitado ao papel --type-section). Não alterar espaçamento, texto ou tamanho dos demais elementos. Conferir 1920px, 1024px e celular.

# Conteúdo e contato da Luxe Beauty no About

Atualizar somente o conteúdo visual do About para a marca e os três serviços confirmados, sem inventar nome pessoal, credenciais, tempo de experiência ou métricas. Instagram confirmado luxebeauty_jv e WhatsApp confirmado 5547988371308 na configuração compartilhada; migrar mensagens do WhatsApp à Luxe Beauty. Links do About abrem em nova aba com noopener noreferrer. Ícones de catálogo local para o rótulo e os valores; manter ícones sociais reconhecíveis, foto, layout e tipografia. Preservar demais textos da página nesta etapa.

# Restauração sutil do retrato

Pedido: melhorar rosto, imagem e cabelo sem perder os traços originais. Usar PNG branco como alvo e fotografia original como referência de identidade. Ferramenta integrada image_gen, correção conservadora de nitidez, exposição e definição dos fios, pele com textura e expressão natural. Preservar uniforme branco, composição e transparência. Salvar versão irmã e atualizar somente imagem do About. Não alterar layout ou textos; manter versões anteriores disponíveis.

# Uniforme branco no retrato do About

Trocar somente o uniforme rosa por branco, mantendo fundo transparente, enquadramento, rosto, cabelo, joias e braços. Edição pela ferramenta integrada image_gen; compor apenas a região rosa da roupa sobre a foto original para preservar as demais áreas. Salvar versão irmã e atualizar somente importação/alt do About. Preservar layout e textos.

# Retrato real no About

Substituir somente a fotografia do About pela imagem enviada em 27/12. Preparar transparência com a ferramenta integrada image_gen e aproveitar apenas o canal alfa sobre os pixels originais para preservar rosto, cabelo, roupa e textura da fotografia real. Cortar a base acima da marca da câmera, sem reconstruir partes da pessoa. Salvar PNG local e importar no componente da seção. Preservar composição, tipografia e demais conteúdos nesta etapa. Conferir foto e transparência no desktop e celular.

# Paleta acolhedora e botões contemporâneos

Pedido autorizado: melhorar a paleta global e modernizar os botões de agendamento dos serviços. Direção: marfim quente, ameixa profundo, champagne desaturado, rosa seco e sálvia suave. Preservar dimensões, espaços, tipografia, fotos, marcadores e linha vertical dos cards. Botões com cantos de 16px, superfície ameixa, sombra sutil e apoio champagne para o WhatsApp; hover com revelação suave e foco visível. Ajustar as cores fixas da logo horizontal e do Circle Check à paleta. Sem dependências. Conferir contraste, desktop e mobile; respeitar movimento reduzido.

# Troca exclusiva dos pontinhos por ícones de biblioteca

Substituir apenas os nove pontinhos por Circle Check original da biblioteca Tabler, com licença MIT já presente em src/assets/icons/tabler. Ícone local de 15px ocupa o mesmo espaço visual do ponto com halo, posicionado absolutamente sem afetar medidas, linha vertical, tipografia, padding ou gap dos cards. Comparar as dimensões antes e depois. Nenhuma outra alteração visual.

# Restauração dos marcadores originais

O usuário pediu que a lista de informações voltasse ao visual anterior. Restaurar pontinhos com halo e linha vertical de conexão, removendo as divisórias horizontais. Preservar textos, pesos, espaçamentos, fotografias e ícones de catálogo dos cards.

# Correção estrita do layout dos cards

Restaurar o formato original das fotos, com cantos superiores de 26px e base reta, e o padding original de 24–30px do corpo, incluindo a exceção de 20px em telas estreitas. Manter somente a retirada da borda e do fundo do card. Preservar divisórias finas já solicitadas. Remover desenhos próprios e incorporar SVGs originais do catálogo IconOven: false-lashes, eyebrow e waxing-strip, obtidos via Iconify, com licença MIT e procedência locais. Não instalar dependências ou carregar ícones por CDN na aplicação. Preservar demais seções e tipografia já corrigida.

# Cards de serviços sem moldura

Pedido atual: preservar fotografias, retirar bordas e painéis claros dos cards e trocar marcadores pontilhados por divisórias finas champagne. Substituir números por desenhos SVG exclusivos dos serviços: linha de cílios, arco de sobrancelha com fios e espátula de cera. Ícones com traço consistente e suporte translúcido discreto. Limitar Host Grotesk à primeira linha do H2; restaurar segunda linha cursiva, títulos dos cards e peso regular das descrições. Preservar destaque da marca no texto de apoio em duas linhas. Sem dependências ou mudanças de arquitetura. Verificar desktop e mobile.

# Tipografia e hierarquia dos serviços

Trocar o ícone de limpeza por brilho vetorial em tom espresso/champagne. Aplicar Host Grotesk, a fonte do hero, aos títulos da seção e dos cards, sem itálico ou corte decorativo. Texto de apoio em duas linhas curtas, com Luxe Beauty em negrito. Destacar também a informação principal de cada card. Preservar fotos, layout, navegação e efeitos; conferir desktop e mobile sem transbordamento.

# Serviços com resultados finalizados

O usuário pediu mostrar resultados finais para chamar atenção. Usar as fotos reais de cílios e sobrancelhas já fornecidas. Refazer a cena de epilação para mostrar apenas pernas sem pelos aparentes, sem instrumentos, mão ou procedimento em andamento. Alinhar títulos, descrições curtas, catálogo e contato dos cards aos três serviços confirmados. Não atribuir a imagem de epilação a atendimento real da Luxe Beauty. Nenhuma indicação de procedência na interface, alt ou ARIA, conforme pedido; registro técnico apenas. Preservar layout e demais seções.

# Revisão da naturalidade nas fotos de serviços

O usuário rejeitou o acabamento das primeiras imagens geradas. Para cílios e sobrancelhas, reutilizar as fotografias reais já enviadas (trabalho-4.webp e trabalho-3.webp). Epilação: nova cena com aparência de registro de atendimento, luz comum e faixa de papel na perna. Sem tratamento publicitário ou suavização de pele. Pedido continua limitado às imagens e respectivos alts; não reescrever textos nesta etapa.

# Fotografias dos três serviços

Pedido atual: substituir somente as imagens dos cards por cenas de cílios, design de sobrancelhas e epilação com cera. Gerar fotografias editoriais realistas com a ferramenta integrada image_gen; adultos, textura natural, ferramentas plausíveis, luz suave e fundo neutro, sem marca, texto ou alegação de resultado real da Luxe Beauty. Usar enquadramento horizontal3:2 adequado ao topo dos cards. Alt descritivo somente do conteúdo visível, sem menção a IA, conforme pedido. Não alterar layout, hero, animações ou conteúdo comercial nesta etapa. Procedência e prompts ficam apenas na documentação técnica. Arquivos finais locais importados como módulos em services.content.ts.

# Proporção exata do título de tablet no celular

Remover as tentativas de máscara específica da letra E. O usuário quer o título aprovado de 768px reduzido proporcionalmente: fonte 12,5vw, entrelinha1 e tracking -2px escalado em relação a768px; faixa única em44% com12% de altura. Preservar a altura de tela mobile. Publicação do código solicitada no repositório brunosilvamariano/luxe-beauty.

# Mobile em altura de tela e corte limpo no título

Correção solicitada após capturas: remover sobra da barra do E no corte horizontal, aproximar a geometria das fotos à versão de 768px aprovada e ocupar a altura útil da tela mobile. Ajustar somente até 599px: faixa de corte proporcional à fonte com folga para antialiasing, hero com min-height de 100svh menos cabeçalho de 75px, distribuição vertical flexível e fotos em cinco posições com passos de 65%. Preservar fotos naturais, sombra única, desktop e tablet. Em telas baixas, permitir fluxo vertical em vez de cortar conteúdo.

# Refinamento mobile preservando tablet aprovado

O usuário aprovou a composição de 768px e rejeitou a de 425px. Alterar somente até 599px: restabelecer corte horizontal do título, etiquetas coloridas com cursores, fotos um pouco maiores e espaços proporcionais. Manter as cinco fotos naturais em leque com sombra única e navegação. Não alterar a composição aprovada a partir de 600px. Conferir 320, 390, 425 e 768px.

# Cabeçalho alinhado aos textos verticais

Correção explícita do usuário: no desktop, alinhar a borda esquerda da logo ao texto lateral Cílios/Sobrancelhas/Epilação e a borda direita do toggle ao texto lateral Serviços/Agendar, em vez de alinhar ao H1. Medir os dois limites reais e usar no padding do cabeçalho. Preservar composição mobile, fotos e demais efeitos.

# Fotos naturais e sombra única do conjunto

O usuário pediu retirar o tratamento de silhueta e usar as fotos normais. Restaurar as fotografias sem remoção de fundo, preservar a orientação corrigida das fotos 2 e 6, manter as cinco posições e dimensões. Remover fundos coloridos, janelas internas e sombras individuais. Aplicar um único drop-shadow ao container do leque, calculado sobre a composição das cinco imagens; nenhuma sombra em cada card. Demais efeitos, cores das etiquetas e alinhamento do cabeçalho preservados.

# Correção dos recortes e da orientação

O usuário apontou a falha dos recortes ampliados saindo em retângulos do topo dos cards. Corrigir: conter cada foto por inteiro no fundo colorido, alinhar à base, respeitar o recorte original e impedir transbordamento. Profundidade somente por sombra suave. Normalizar a orientação da quinta foto enviada (180 graus) e da foto 2 (90 graus) sem redesenhar pixels ou alterar resultados. Salvar derivados editorial PNG, mantendo os recortes originais intactos.

# Ajuste de alinhamento, sombra e fundos dos recortes

Pedido: destacar o texto lateral com sombra discreta, alinhar logo/menu às bordas do título principal e dar cor de fundo visível aos cinco recortes. Usar a medida real do H1 para a largura interna do cabeçalho, observando também mudanças de fonte e viewport. Fundos coloridos ocupam o card inteiro; silhuetas ligeiramente mais estreitas e avançadas acima do limite, sem moldura adicional. Preservar arquivos das fotos, leque e animações.

# Quinta imagem e escala do leque

Incluída a fotografia JPEG enviada durante a execução. Cinco cards na escala verificada da referência: 16vw no desktop, 23vw no celular; posições horizontais -130%, -65%, 0, 65%, 130% e rotações -10, -5, 0, 3 e 8 graus. A transparência foi preparada por image_gen e aplicada aos pixels originais, sem utilizar os rostos redesenhados. Prompt resumido: extrair apenas o fundo, manter canvas/orientação/posição originais e não retocar nem reconstruir partes ausentes. Os PNGs finais em hero/trabalho-N-recorte.png conservam os canais RGB originais; somente alfa difere.

# Silhueta em primeiro plano nos cards

Pedido: dar a impressão de que o rosto está ligeiramente à frente do card. Preparar recortes transparentes das quatro fotos reais com a ferramenta integrada image_gen, sem completar rostos fora do enquadramento. Usar somente a transparência resultante como máscara aplicada aos pixels da foto original, quando alinhada, para preservar o resultado real de cílios, sobrancelhas e pele. Não usar pixels redesenhados. Cards em fundos suaves, camada de rosto com pequeno avanço acima do limite e sombra localizada no contorno. Manter leque e animações existentes, sem nova dependência. Conferir o recorte e a legibilidade no desktop e celular. Não substituir a identidade das clientes nem suavizar resultados.

# Revisão dos cards e movimentos conforme Adion

O usuário rejeitou as molduras. Retirar o passe-partout: fotos reais preenchem os cards novamente, sem filtros ou alteração dos resultados. Adicionar rosa suave e sálvia nas etiquetas e lavanda no hover do CTA, em tokens. Cursores com geometria côncava, tamanho 20px, canto inferior afastado 18px vertical/20px horizontal, rotação 80 graus esquerda e 180 graus direita, conforme estilos públicos verificados. CTA entrada y30/opacity em 0,25s após 0,6s; hover revela camada clara curva em 0,6s. Etiquetas: entrada scale0 com back.out(2)/back.out(1.8), início1,97/2,23; oscilação y15 a0, 1s cada direção, linear, inícios2,29/2,86. Reutilizar GSAP local já instalado, sem scripts externos. Movimento reduzido mantém tudo estático e legível.

# Composição editorial dos trabalhos — nude e champagne

Pedido autorizado: compor as quatro fotos reais sobre fundos nude e champagne, na proporção dos cards da referência, sem alterar os resultados. Fazer a composição na interface, preservando os arquivos fotográficos: foto quadrada completa em janela interna com cantos suaves, respiro colorido em torno, sem retoque, filtro, remoção de fundo ou geração de partes do rosto. Manter o leque, inclinações, tipografia e etiquetas existentes. Cards na proporção 260:305, responsivos; fundos alternados em tokens. Nenhuma dependência ou recurso externo. Validar fotos carregadas, enquadramento integral, proporção e ausência de transbordamento.

# Ajuste dos cursores das etiquetas

Substituir os triângulos CSS por pequenos cursores SVG côncavos, com silhueta mais próxima da referência enviada. Preservar as etiquetas, os tons champagne e o leque. Nesta revisão, avaliar a direção de arte das fotografias sem alterar pele, cílios ou sobrancelhas, nem inventar partes fora do enquadramento.

# Correção de direção — reproduzir a referência Adion

O usuário rejeitou a interpretação suavizada e pediu seguir exatamente a referência, inclusive a fonte. Esta decisão substitui a inspiração livre anterior. Fonte verificada no site: Host Grotesk, peso 700 no título de 250px/225px e peso 400 nos textos e ações. Arquivo variável oficial google/fonts, licença SIL OFL em src/assets/fonts/host-grotesk. Carregar com next/font/local na abertura e cabeçalho. Ajustar proporcionalmente o título Luxe Beauty para acomodar o nome mais longo, preservando caixa alta, peso, entrelinha e corte horizontal no desktop. A logo SVG original continua no cabeçalho.

Reproduzir cabeçalho sem CTA e frase central, margens de 30px desktop e 20px celular, menu de duas linhas. Hero sem eyebrow superior, segundo parágrafo, chamada manuscrita e molduras/legendas. Texto central, CTA simples, textos laterais verticais desktop, etiquetas flutuantes e fotos em leque também no celular. Usar quatro fotografias reais sem repetir uma quinta. Preservar marfim/espresso/champagne. Não inventar redes ou endereço. Atualizar somente o WhatsApp flutuante visível na abertura para o contato confirmado. Demais seções fora desta etapa.

# Hero e cabeçalho Luxe Beauty — referência Adion

Escopo: substituir somente a abertura e o cabeçalho com inspiração na composição observada em https://adionn.webflow.io/. Manter marfim, champagne e espresso, fontes locais e escalas compartilhadas. Marca vetorial ampliada ao centro, apresentação curta de cílios, sobrancelhas e epilação com cera, CTA de agendamento e quatro fotografias reais fornecidas pelo usuário dispostas em leque. Cabeçalho leve com logo horizontal, botão visível e menu expansível acessível. Adaptar o leque no celular para manter detalhes e evitar transbordamento. Animações suaves com suporte a movimento reduzido.

WhatsApp confirmado pelo usuário: +55 47 98837-1308. Usar mensagens de agendamento próprias da Luxe Beauty na nova abertura; demais seções continuam pendentes de adaptação. Nenhuma técnica, resultado, depoimento, métrica ou localização nova será inventada. Não reaproveitar os contatos Fritz nos novos botões.

Arquitetura por seção preservada, sem novos componentes ou dependências. Editar hero.tsx, hero.content.ts e hero.css existentes; header.tsx e header.css existentes; acrescentar fotografias locais WebP na pasta de imagens do hero e wordmark SVG na pasta existente luxe-beauty. Retirar a montagem PortraitTravel de page.tsx, pois sua origem era o retrato removido. Os demais efeitos e seções permanecem. Fotos preservadas em enquadramento e cor, apenas convertidas para WebP. Validar larguras 320, 390, 768 e 1440, menu, âncoras, teclado, carregamento de imagens e qualidade estática/build.

# Luxe Beauty — logo vetorial

Usar a marca enviada pelo usuário: manter símbolo e nome Luxe Beauty, retirar as duas linhas pequenas de serviços. Vetorizar os contornos em paths, sem fontes externas ou bitmap incorporado. Versão principal em champagne dourado sobre transparência; assinatura horizontal espresso para legibilidade no cabeçalho e rodapé claros. Preservar a geometria reconhecível da referência, sem criar nova marca. Não modificar hero, fotos ou textos comerciais nesta etapa.

A ferramenta integrada image_gen foi usada para uma tentativa de limpeza da imagem, mas o bitmap retornado apresentou artefatos e foi descartado. Os SVGs finais foram vetorizados diretamente da imagem original enviada, isolando símbolo e nome, simplificando os contornos e ajustando curvas quadráticas. Sem bitmap incorporado e sem dependência de fontes. Prompt da tentativa: remover apenas as duas linhas pequenas de serviços, preservar símbolo e Luxe Beauty, fundo transparente, bordas limpas e dourado champagne discreto.

# Direção atual — paleta premium para estética

Escopo autorizado: alterar somente as cores para preparar a identidade visual de serviços de cílios, sobrancelhas e epilação. Não definir nome, marca, técnicas ou conteúdo comercial nesta etapa.

Direção: marfim quente como base, espresso nos textos e ações, champagne e areia nos detalhes. Alternar superfícies claras com faixas espresso e gradientes tonais discretos. Evitar dourado claro em textos sobre fundo claro. Preservar cores oficiais das plataformas, fotografias, fontes, dimensões, navegação, animações e conteúdo. Recursos gráficos incorporados às imagens ficam para a futura troca de marca e fotos.

Implementação: paleta central em src/styles/tokens.css, exposta ao Tailwind; atualizar as cores existentes nos arquivos responsáveis, sem novas camadas de sobrescrita, dependências ou mudança de arquitetura. Validar compilação, qualidade estática e contraste dos pares principais. A documentação abaixo registra o histórico anterior da Fritz.

# Fritz — correção e limpeza

## Comparador, resumo Google e tablet — 10 de dezembro de 2026

Corrigir a largura da área comparativa para preencher a moldura de maneira simétrica, sem mudar o controle deslizante ou as imagens. O limite de altura não deve reduzir a largura automaticamente. Resumo Google: remover Fritz · Joinville, manter a marca à esquerda e apresentar no celular a nota 5,0, as estrelas amarelas, as 291 avaliações já cadastradas e os links existentes. Manter o fundo mobile transparente.

Para a faixa de tablet de 768 a 991 px, liberar o conteúdo do hero abaixo do cabeçalho e equilibrar as colunas sem mudar a escala tipográfica. Organizar Sobre em uma coluna com retrato e texto de largura controlada, evitando o título comprimido e a grande sobra acima da foto. Preservar as composições de celular e desktop amplo, a imagem em viagem, menu, âncoras, carrossel e movimento reduzido. Sem dependências, páginas ou componentes novos.

Conferência visual em 320, 390, 768 × 776 e 1440 px, com os limites de tablet também inspecionados em 991 e 1024 px. Comparador com margens laterais iguais de 8,8 px no desktop e altura máxima preservada em 640 px. Controle responde a Home, End e setas; navegação das avaliações avança o carrossel e a barra de progresso. No tablet de 768 px, o título de Sobre mantém 41,856 px e passa de quatro para duas linhas, com retrato de 380 px e texto limitado a 640 px. Resumo Google mobile completo, sem cartão de fundo, e sem o rótulo de localização. Nenhuma rolagem horizontal nas larguras verificadas.

## Crédito Clarideias — 10 de dezembro de 2026

Substituir o crédito do rodapé por Desenvolvido por Clarideias, com link para https://www.clarideias.com.br/. Usar a logo PNG enviada pelo proprietário com fundo removido, preservando formas e gradientes. Ícone compacto sem cartão escuro, borda ou sombra de fundo. Preservar tipografia, composição do rodapé, foco por teclado e demais seções. Retirar a assinatura gráfica anterior se não houver outro consumidor. Não alterar documentos de titularidade ou contratos nesta troca de crédito visual.

Arquivo final: src/assets/images/shared/clarideias/clarideias-logo.png, PNG RGBA de 256×256 pixels. Fundo removido pela ferramenta integrada image_gen; alfa preservado na otimização e margem transparente ajustada para o ícone de 30 px. A versão final elimina também o brilho difuso para evitar halo sobre o rodapé claro. Nenhuma biblioteca nova.

Conferência em 320, 390 e 1440 px sem transbordamento. Crédito acessível Desenvolvido por Clarideias com href HTTPS informado; ícone carregado a 30×30 px, fundo CSS transparente e sem sombra. O contorno aparece somente no foco por teclado. PNG com alfa verificado e assinatura anterior removida por não ter outro consumidor na aplicação.

Prompt final utilizado:

```text
Edit target: the attached original Clarideias logo. Make a clean production-ready transparent PNG cutout of ONLY the three original smooth logo elements: the blue-violet-cyan C ring, the cyan-to-green diagonal rounded bar, and the solid orange dot. Preserve the exact original geometry, gradients, colors and relative positions. Remove the dark navy background and remove the diffuse glow around the orange dot; the orange dot itself must remain solid and unchanged. All areas outside the three colored shapes, including the inside of the C and between the bar and ring, must have alpha=0. The shape interiors must be fully opaque, not speckled, with crisp smooth anti-aliased boundaries. No stray pixels, no grunge, no dark outlines or matte, no checkerboard pixels, no tile or background of any color. This is exact flat logo artwork, not a new drawing or redesign. Deliver centered, ample transparent space, uncropped.
```

## Coerência tipográfica e limpeza do comparador

Incluir Antes e Depois nos mesmos seletores compartilhados de título de seção, título de card, corpo, etiqueta e ação. Remover os tamanhos e entrelinhas paralelos da seção, inclusive a exceção mobile. Retirar o texto explicativo abaixo do comparador e suas referências ARIA; manter textos alternativos descritivos, instruções do controle e procedência na documentação técnica.

Conferência: títulos do comparador e de Serviços idênticos em tamanho, peso, família, entrelinha e espaçamento no desktop de 1440 px e no mobile de 390 px; subtítulos e botões também compartilham os mesmos papéis. Texto removido, controle por teclado preservado e larguras 320/390/1440 sem transbordamento.

## Contorno no carregamento do hero

Separar a restauração da posição de uma âncora do foco solicitado por uma ação do visitante. No carregamento e no histórico, ajustar a rolagem sem focar automaticamente a seção inteira. Preservar foco e contornos acessíveis dos controles e da navegação acionada pelo visitante. Nenhuma alteração nas dimensões, imagens, cores ou composição do hero.

Reprodução confirmada: carregar #inicio focava a seção, adicionava tabindex=-1 e acionava o contorno global de foco. Após a correção, o carregamento deixa o foco no body e o hero sem outline; Tab mantém o contorno dos links e o atalho para conteúdo continua focando o main.

## Antes e depois e ajustes de composição — 9 de dezembro de 2026

Adicionar uma seção editorial de antes e depois após o processo e antes das avaliações. Composição elegante com título na escala compartilhada, fotografia ampla em moldura discreta, comparação por controle deslizante acessível e rótulos Antes/Depois, detalhes em azul, sem métricas ou promessas de resultado. O proprietário autorizou expressamente gerar imagens com aparência fotográfica em vez de fornecer pares reais. Usar uma cena ilustrativa de sofá e sua versão higienizada, preservando cenário, enquadramento e textura. A interface não deve incluir texto explicativo de origem, conforme ajuste posterior solicitado pelo proprietário. Não atribuir a cena a um caso real ou cliente identificado. Registrar procedência e prompts na documentação. Componentes e conteúdo seguem a arquitetura por seção; não adicionar dependências.

No mobile, alinhar Fritz/Joinville e estrelas em uma coluna à esquerda e a marca Google à direita, preservando cores oficiais e o restante do carrossel. Centralizar verticalmente o conteúdo do contato removendo o deslocamento para baixo, sem alterar sua altura ou enquadramento. No rodapé, remover somente o CTA Falar com o Fritz e alinhar a marca e a descrição à esquerda. Preservar navegação, contato, crédito, links de privacidade e demais seções.

Conferência no navegador: cinco larguras (320, 390, 768, 1024 e 1440 px), sem transbordamento horizontal ou imagens quebradas. Controle deslizante respondeu ao clique, setas, Home e End, com texto acessível sincronizado e foco visível. No contato, margens verticais equilibradas: 88 px no mobile de 390 px e 158,8125 px no desktop de 1440 px; altura desktop mantida em 680 px. Rodapé mobile com marca e descrição em x=24 px, sem o CTA removido. Resumo Google mantém cores oficiais e estrelas abaixo da identificação. Imagens geradas pela ferramenta integrada e otimizadas em WebP, com procedência e prompts documentados. Passaram os 34 testes existentes e o build final webpack; nenhuma dependência foi adicionada.

## Documentação, privacidade e ajuste mobile — dezembro de 2026

Criar README com capa azul animada discreta, alternativa estática para movimento reduzido, fotografias reais do projeto, navegação e guias técnicos. A capa pertence somente à documentação; não alterar a apresentação do site. Documentar autoria, licenças e uma proposta contratual de reserva de reutilização, separando código genérico de materiais da Fritz.

Manter a página única e apresentar a política em diálogo nativo acessível. Aviso compacto com a paleta azul atual, escolhas equivalentes quando houver opcionais e confirmação informativa enquanto estiverem desativados. Preferências revisáveis no rodapé. Responsável: Fritz, WhatsApp +55 47 99905-1278. Preservar cabeçalho, retratos, navegação, animações e composição das seções. No mobile, corrigir apenas o recuo horizontal adicional do texto do hero para coincidir com o container das demais seções.

Verificação desta revisão: hero e serviços alinhados em 24 px na largura de 390 px e em 20 px na largura de 320 px. Política conferida em 320, 390 e 1440 px, sem transbordamento, com Escape e retorno de foco. Preferências abertas pelo rodapé recebem foco e o devolvem ao botão após salvar. No build de produção, o aviso apareceu na primeira visita e permaneceu fechado após confirmação e recarga; nenhum SDK opcional foi carregado na configuração desativada. Passaram 34 testes, lint, TypeScript, formatação, build webpack e auditoria HTTP de SEO/semântica. Links locais da documentação conferidos; capa GIF com 12 quadros e alternativa SVG. Sem medição Lighthouse ou certificação jurídica/WCAG.

Referência de layout, fontes, dimensões, responsividade e interatividade: https://psicologaflaviaoliveira.vercel.app/. Somente as cores continuam vindo de https://andressapsi.vercel.app/. Página única com conteúdo, contato, imagens e avaliações reais da Fritz.

Correções: ícones centralizados sem recorte; fundos contínuos de seção; mesmos containers e espaçamentos do site publicado. Consolidar o CSS por seção e retirar camadas corretivas e variantes antigas. Preservar menu, âncoras, imagem em viagem, faixas, processo por rolagem, carrossel manual, FAQ e consentimento. Inter e Courgette locais com OFL; nenhuma fonte alternativa será mantida.

A limpeza segue a cadeia real de imports das entradas Next, dos testes de funções ativas e das configurações. Eliminar documentação histórica de outros projetos, seções desativadas, mídias, fontes, scripts e estilos sem consumidor. A estrutura completa existente e planejada está em estrutura-limpeza.txt; a árvore final será atualizada após a verificação.

## Validação da correção

Ícones verificados no navegador: SVGs de 58 px centralizados em círculos de 144 px, com 43 px em cada eixo, sem recorte. Processo com fundo contínuo e quatro colunas no desktop, conforme a referência publicada. Menu, fechamento ao navegar, FAQ exclusivo e carrossel manual/por teclado conferidos. Larguras 320, 390, 768 e 1440 px sem rolagem horizontal. Nenhuma imagem quebrada nem erro de console na conferência final.

A limpeza removeu 215 arquivos sem consumidor da aplicação, documentação, scripts e mídia. Formulário e mapa desativados foram eliminados junto com seus testes específicos; os 26 testes das funcionalidades mantidas passaram. A auditoria HTTP confirmou página única, âncoras, contato, sitemap e redirecionamento de /servicos. Caches antigos e backups locais também foram descartados, preservando apenas os diretórios de saída usados pelos servidores/validação atuais.

## Ajustes solicitados nas imagens e contatos

Usar os PNGs hero.png e about.png enviados por Bruno, convertidos para WebP com transparência e sem margens vazias. Separar as fotos e manter o efeito de viagem com coordenadas de rosto próprias. Limpar apenas legendas, controles de vídeo e sobreposições da montagem content.jpg com a ferramenta integrada de edição de imagens; preservar as três cenas. Prompt: remover textos e controles sobrepostos, mantendo identidade, pessoas, roupas e ferramentas. Arquivos finais em src/assets/images/pages/home/hero/hero.webp, home/about-fritz/about.webp e home/hero/desktop.webp. Uniformizar header/status e CTAs, restaurar crédito textual com link para Bruno Mariano, usar botão flutuante circular verde WhatsApp e ícones sociais centralizados. Faixa de atendimento alimentada pelas sete cidades reais já cadastradas.

## Refinamento de enquadramento e rodapé

Reduzir o hero em aproximadamente 8%, usar o novo about.png enviado (com o rosto acima do painel, como na referência), refinar os círculos sociais com acabamento discreto e foco acessível. Manter a altura do contato e preservar cabeças: reduzir a sobra de paralaxe e ancorar a imagem no topo. Aumentar o contraste do lettering Fritz no rodapé; crédito com marca original do Bruno, coração e nome, conforme captura enviada.

Contato: seguir rigorosamente o layout publicado da Flávia. Imagem ao fundo em toda a seção, conteúdo e ações centralizados sobre a imagem; nenhuma coluna lateral ou faixa fotográfica separada no celular. Manter 680 px mínimos no desktop e os espaçamentos responsivos originais. Ajustar somente o enquadramento da imagem.

## Fotos dos serviços e uniformidade do rodapé

Substituir ícones dos três círculos por fotografias já existentes no projeto, convertidas para WebP, sem geração de imagens. Preservar cards e interações. Rodapé com texto neutro uniforme, mesmos alinhamentos da referência Flávia, lettering suave da paleta azul e crédito compacto de 30 px/13 px, sem borda, sublinhado ou efeito no hover.

Redes sociais: remover o isolamento de empilhamento da seção Sobre para que os botões fiquem acima do retrato em viagem. Manter verde WhatsApp e gradiente Instagram tanto em repouso quanto no hover.

## Replicação completa da referência publicada e local

Comparação a 1440 e 390 px: header CTA 56→48 px, descrição do hero 15→16 px, entrelinhas, alturas dos cards, processo mobile, avaliações, FAQ e rodapé divergiam. Reaplicar a ordem completa das sete folhas da pasta natane_psi, consolidando em arquivos por seção já existentes. Preservar tokens Fritz, conteúdo e contatos reais, fotos dos serviços, fontes locais, redes sociais com cores oficiais e sua sobreposição corrigida. Sem mudanças na arquitetura. Conferir também 320, 768 e 1920 px, menu, âncoras, carrossel, FAQ e processo por rolagem.

### Conferência final da replicação

Referência publicada e pasta local comparadas em 320, 390, 768, 1024, 1440 e 1920 px. Comparação de 58 alvos de layout com 21 propriedades; tipografia, display, posição, padding, gap, bordas e alinhamento coincidem, com a exceção intencional das fotos reais nos círculos em lugar dos ícones. Larguras e quebras de textos podem variar pelo conteúdo real.

Em 1440 × 1000 px, depois de fontes e ScrollTrigger estabilizarem, as alturas coincidem: hero 1000 px; serviços 939,375 px; Sobre 832 px; processo 590,05 px; avaliações 945,375 px; FAQ 773,6 px; contato 680 px; rodapé 799,5 px. O painel conserva as 291 avaliações e a data de consulta reais; o contador fica em uma linha. Relatos completos continuam na fonte, com prévia de duas linhas nos cards. FAQ reorganizado em cinco itens, incorporando a indicação da impermeabilização à pergunta de escolha do serviço.

Menu e fechamento por âncora conferidos. FAQ exclusivo com as sete cidades reais. Carrossel avançou por botão e teclado (grupos 2 e 3, deslocamentos correspondentes). Processo mobile progrediu de 0 a 1; no desktop permaneceu fixado e avançou a 0,731 por PageDown, com três números alcançados. Contato mantém fundo integral e conteúdo centralizado, esconde o botão flutuante ao entrar. Seis larguras sem transbordamento horizontal ou imagens quebradas; sem erros de console na conferência.

Lint, TypeScript, formatação e 26 testes passaram. As preferências de movimento reduzido continuam tratadas no CSS e nas funções de animação; não foi feita emulação dessa preferência no navegador. Nenhuma medição Lighthouse foi alegada.

## Paleta definitiva: Andressa

Aplicar exclusivamente as cores publicadas em https://andressapsi.vercel.app/, preservando integralmente medidas, fontes, layout e animações da Flávia. Tokens verificados: paper #f7f8fa, ink #253342, muted #5f6b78, blue #2854d7, coral #e57e61, line #e2e6ec. Copiar também cores de gradientes, estados, bordas, sombras e superfícies: avaliações azul-marinho, cards claros, faixas azuis e rodapé claro. Conservar as cores oficiais de Google, Instagram, WhatsApp e da marca Bruno. Nenhuma imagem, fonte, texto ou recurso externo será carregado pelo site para aplicar a paleta.

Paleta conferida no desktop e celular: header branco, CTA #315fe3→#244bcc, faixas #7ea6ff→#0a1230, avaliações com fundo #0d1530/#0a1127/#0c1330, cards claros e textos #4f5d6b. Medidas das oito seções preservadas em 1440×1000 px. Celular sem transbordamento nem imagens quebradas.

## Correções pedidas após a paleta

Restaurar hero menor (82% desktop, 92% mobile); corrigir o preenchimento indevido do arco SVG dos cards, sem redesenhar sua composição; usar apenas gradientes azuis no Sobre e nos CTAs; substituir girassóis por bolhas/gota de higienização em SVG local; retirar amarelo decorativo, inclusive estrelas e tratamentos gráficos do Google; avaliações em azul-gelo claro com texto escuro. Fotos reais mantêm suas cores originais. Sem alteração das alturas das seções.

Exceção confirmada pelo usuário: restaurar integralmente as cores oficiais do Google e estrelas amarelas. No mobile, o painel do resumo Google deve ficar sem fundo, borda e sombra, mantendo a faixa multicolorida. Demais elementos decorativos continuam sem amarelo.

Conferência final: arco dos serviços com fill none, hero a 82% no desktop e 92% no mobile; CTA da FAQ #315fe3→#244bcc com texto branco; Sobre somente com azuis; símbolo local de bolhas carregado. Google com as seis letras oficiais e quatro cores do G preservadas, estrelas #fbbc05; painel mobile transparente, sem borda e sem sombra. Sem transbordamento horizontal na conferência mobile.

Ajuste das avaliações: título em duas linhas fixas (Quem recebeu esse / cuidado conta.), com redução fluida somente nas telas até 374 px. Substituir os pontos por progress nativo sincronizado com o grupo ativo; manter setas, deslize e navegação por teclado. Removidos estilos dos pontos desativados.

## Correção do rodapé: preservar o layout

Restaurar a composição anterior conforme a imagem enviada: marca, texto curto e CTA; colunas Navegar, Contato e Redes; lettering Fritz e crédito Bruno. No celular, manter marca centralizada e Navegar/Contato lado a lado. Corrigir apenas respiros, alinhamentos e quebra do telefone, sem painel novo, títulos extras ou reorganização do layout. Substituir os estilos do redesenho descartado.

## Rodapé mobile: espaço final

Usar o respiro enxuto da referência Oxnod apenas como orientação para o acabamento inferior. Preservar composição, textos, lettering e desktop. Reduzir o padding inferior mobile de 96 para 24 px, respeitando a área segura do aparelho, e aproximar copyright/crédito. Ocultar o WhatsApp flutuante enquanto a base estiver visível no mobile, evitando sobreposição sem reservar uma faixa vazia.

## Contato: enquadramento e informação das avaliações

Priorizar o topo das três fotos reais para revelar as cabeças do Fritz, conservando altura, composição central, CTAs e paralaxe. Reduzir o escurecimento nas bordas e manter contraste concentrado atrás do texto. Remover a frase de data de consulta do resumo Google, conservando a data no conteúdo de origem.

Enquadramento final com as três faixas da imagem original tratadas separadamente no desktop. Foto da direita priorizada no mobile; texto deslocado dentro do espaço existente para liberar os rostos. Altura desktop de 680 px preservada; celular conferido em 320 e 390 px, sem transbordamento e com botões contidos na seção. Data removida do resumo visível e estilos exclusivos desse texto eliminados.

Ajuste de contraste solicitado: intensificar a sobreposição azul-marinho sobre as fotos do contato, com maior escurecimento na região dos textos. Preservar enquadramentos, altura, tipografia e botões.

## Links principais do cabeçalho

Completar o menu com Avaliações e Contato, junto de Serviços, Sobre o Fritz, Como funciona e Dúvidas. Mesma lista no desktop e mobile; marca retorna ao início e CTA continua no WhatsApp. Preservar composição, cores, navegação por âncoras e fechamento do menu; conferir encaixe nas larguras intermediárias.

## Cards de serviços: nova composição autorizada

Refazer os cards com liberdade criativa: cabeçalho azul sóbrio, foto real circular com aro branco, título com espaço próprio e numeração discreta. Corpo claro com três informações conectadas por linha fina e pontos azuis; CTA azul com WhatsApp. Alturas alinhadas no desktop; duas colunas no tablet e uma no celular. Preservar título da seção, identidade, links reais e demais seções. Substituir integralmente o CSS anterior dos cards, removendo arcos, círculos e camadas sobrepostas sem criar novos arquivos ou dependências.

Correção de direção enviada durante a implementação: as fotos devem ocupar integralmente o topo dos cards. Substituir miniatura circular por foto ampla com título sobre gradiente escuro, mantendo os três pontos, CTA e corpo claro. Preservar a camada da seção acima do retrato em movimento para que ele continue passando atrás dos cards.

## Capa de compartilhamento e buscadores

Usar a captura enviada Studio_Showcase_1796795825409.png como imagem oficial de compartilhamento. Exportar JPEG 1200×630 mantendo a composição completa, com respiro na cor do site. Open Graph e Twitter reutilizam o recurso local importado; WebPage.primaryImageOfPage e LocalBusiness.image apontam à mesma imagem. Preservar favicon e layout. A escolha e a atualização da miniatura no Google são controladas pelo buscador.

## Revisão de SEO, semântica e divisor

Restaurar a linha fina com o símbolo local de gota/bolhas entre Serviços e Sobre, como decoração sem ocupar espaço no fluxo. Preservar medidas e efeitos das seções. Revisar títulos associados às regiões, hierarquia do rodapé, listas e navegação por teclado. Consolidar WebSite/WebPage/LocalBusiness, canonical, imagem social, robots e sitemap sem inventar dados comerciais. Restringir o foco às avaliações visíveis no carrossel; manter setas, deslize, progresso e movimento reduzido. Comparar dimensões antes/depois no desktop e mobile.

Verificação concluída: dimensões das seções e do rodapé preservadas em 1440×1000 e 390×844 px; sem transbordamento. Menu com Escape e retorno de foco, atalho para conteúdo, FAQ pelo teclado e carrossel até o último grupo conferidos. Auditoria executada no desenvolvimento e no build de produção: H1 único, imagens com alt, IDs/ARIA válidos, canonical, Open Graph/Twitter, imagem acessível, WebSite/WebPage/LocalBusiness, sitemap de uma página com imagem e robots. Lint, TypeScript, formatação, 26 testes e build passaram. Não foi feita certificação WCAG nem medição Lighthouse; dados não fornecidos, como endereço completo e horários, não foram inventados.
