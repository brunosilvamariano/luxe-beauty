# Dependências Nice / Luxe Beauty

Versões fixadas em package.json e package-lock.json. Node.js 22.22.2 e npm 11.15.0.

- next, react e react-dom: aplicação e renderização.
- gsap: entradas, ScrollTrigger e processo por rolagem da referência publicada.
- tailwindcss, @tailwindcss/postcss e postcss: CSS e utilidades tw:.
- typescript, @types/node, @types/react e @types/react-dom: tipagem.
- @biomejs/biome e prettier: lint e formatação.

Framer Motion e suas dependências foram removidos porque nenhuma implementação ativa os utiliza. Não há dependências opcionais especulativas nem recursos de interface carregados por CDN.

Inter variável e Courgette Regular são arquivos locais TTF, com OFL preservada em src/assets/fonts. As duas famílias continuam nas demais seções. A abertura e o cabeçalho Luxe Beauty usam Host Grotesk variável local (300–800), solicitada expressamente para acompanhar a referência Adion. Fonte oficial: https://github.com/google/fonts/tree/main/ofl/hostgrotesk; SIL OFL preservada em src/assets/fonts/host-grotesk/OFL.txt. Todas são carregadas por next/font/local, sem requisições de fonte por CDN. Ícones de serviços derivam de Tabler, com licença MIT em src/assets/icons/tabler/LICENSE.

Verificações: npm run check, npm test e npm run build.

Os cards da Luxe Beauty usam os SVGs originais false-lashes, eyebrow e waxing-strip de IconOven, importados localmente de src/assets/icons/iconoven. Licença MIT e procedência na mesma pasta; caminhos vetoriais preservados. Nenhuma dependência nova ou requisição de ícones em tempo de execução. Catálogo: https://iconoven.com/icons/waxing-strip; licença: https://iconoven.com/licence/icons.
