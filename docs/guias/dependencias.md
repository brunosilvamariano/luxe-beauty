# Dependências Nice / Luxe Beauty

Versões fixadas em package.json e package-lock.json. Node.js 22.22.2 e npm 11.15.0.

- next, react e react-dom: aplicação e renderização.
- gsap: entradas, ScrollTrigger e navegação entre seções.
- tailwindcss, @tailwindcss/postcss e postcss: CSS e utilidades tw:.
- typescript, @types/node, @types/react e @types/react-dom: tipagem.
- @biomejs/biome e prettier: lint e formatação.

Framer Motion e suas dependências foram removidos porque nenhuma implementação ativa os utiliza. Não há dependências opcionais especulativas nem recursos de interface carregados por CDN.

Inter variável e Courgette Regular são arquivos locais TTF, com OFL preservada em src/assets/fonts. As duas famílias continuam nas demais seções. A abertura e o cabeçalho Luxe Beauty usam Host Grotesk variável local (300–800), solicitada expressamente para acompanhar a referência Adion. Fonte oficial: https://github.com/google/fonts/tree/main/ofl/hostgrotesk; SIL OFL preservada em src/assets/fonts/host-grotesk/OFL.txt. Todas são carregadas por next/font/local, sem requisições de fonte por CDN. Os SVGs locais derivados de Tabler preservam a licença MIT em src/assets/icons/tabler/LICENSE.

Verificações: npm run check, npm test e npm run build.

SVGs locais anteriormente utilizados preservam suas licenças nas respectivas pastas. Os ícones ativos de serviços usam a biblioteca descrita abaixo.

A biblioteca lucide-react 1.96.0 foi adicionada por solicitação expressa para ícones de menu, títulos, cards e controles. Peer React ^19.0.0 compatível com React 19.3.0, conferido no npm antes da instalação. Importações nomeadas empacotadas com a aplicação; sem CDN. Licença ISC incluída no pacote. Guia oficial: https://lucide.dev/guide/react.
