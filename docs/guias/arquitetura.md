# Arquitetura Nice / Luxe Beauty

Uma página pública: /. src/app/page.tsx compõe hero, serviços, apresentação da Janice, faixa de serviços, galeria, avaliações, FAQ e contato. src/app/layout.tsx reúne fontes, metadados, dados estruturados, cabeçalho, rodapé, navegação e consentimento.

Cada pasta de src/sections/home contém o componente e o CSS da seção. Conteúdo próprio fica em .content.ts quando necessário. about reúne a apresentação da Janice e o contexto de atendimento local; service-marquee restaura a faixa animada de serviços aprovada, usando loop-marquee. Todos os recursos de imagens são importados como módulos de src/assets/images.

src/components/layout/header/header.tsx controla o estado React do menu, os atributos de acessibilidade e o fechamento por Escape, link e clique externo. site-experience.tsx coordena efeitos GSAP, header fixo, link ativo e âncoras, solicitando fechamento do menu nas mudanças de modo. A galeria de trabalhos usa grade responsiva e diálogo nativo para ampliação e navegação por teclado. O contato final tem loop CSS e pausa explícita. Há alternativas para movimento reduzido.

src/config centraliza contato, origem pública, metadados, privacidade, medição e rotas. src/content mantém atendimento Joinville/Boehmerwald e avaliações atribuídas. src/styles/tokens.css define paleta e escala; tailwind-theme.css expõe os papéis necessários às utilidades tw:. site.css contém fundamentos compartilhados. Estilos editoriais e responsivos ficam junto às seções.

O consentimento e a política permanecem em src/components/analytics. A política abre em diálogo nativo; a preferência é validada por versão, prazo e assinatura das integrações. Nada opcional é inicializado sem configuração e consentimento aplicável.

Inter e Courgette locais nas seções; Host Grotesk no hero e header. Licenças ficam junto às fontes. A assinatura do rodapé usa a logo completa da Clarideias Digitais da biblioteca local do proprietário. Não há imagens remotas na interface.

A estrutura completa existente está em ../estrutura-atual.txt. Scripts de auditoria ficam em scripts; testes em tests/unit.
