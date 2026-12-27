# Operação da Nice / Luxe Beauty

Use Node.js 22.22.2 e npm 11.15.0. Instale com npm ci; execute npm run dev. Para produção, npm run build e npm run start. NICE_BUILD_DIR permite isolar um build de auditoria sem interferir no servidor de desenvolvimento.

A origem atual confirmada é https://luxebeauty-bice.vercel.app. Para um domínio próprio, atualize SITE_URL no ambiente de publicação e no .env.local e faça novo build. Evite manter URLs de outra empresa. SITE_INDEXABLE=true libera a indexação de produção; previews recebem noindex. Credenciais de Search Console e domínio Meta são opcionais e só devem conter valores reais da conta correta.

Contato e endereço: src/config/contact.ts. Atendimento: src/content/service-areas.ts. Metadados: src/config/site.ts e metadata.ts. Grafo de negócio: src/components/seo-business-schema.tsx. Imagem social: src/assets/images/shared/luxe-beauty/social-share.png. Ícones de app: src/app/icon.png e apple-icon.png.

Execute npm run check, npm test e npm run build. Com o site rodando, execute node scripts/audit-nice.cjs http://localhost:3000; para auditar o publicado, substitua a origem pelo endereço público. Verifique desktop e celular, menu, âncoras, carrossel, FAQ, mapa, WhatsApp e assinatura. CTAs externos abrem em nova aba, com noopener noreferrer.

O conteúdo não anuncia preços, horários de funcionamento, promoções nem localidades específicas não confirmadas. Contagem e nota das avaliações são estáticas e precisam de revisão manual junto ao Google. Não publicar credenciais, .env.local, cache ou artefatos de build.

A verificação independente de TypeScript usa tsconfig.check.json para os arquivos autorais e a configuração do Next. Os tipos de rotas continuam importados por next-env.d.ts; a validação dos módulos de rota gerados é executada pelo next build. Isso evita falsos erros de noUnusedLocals nos validadores de desenvolvimento emitidos pelo Next 16.5.3, sem reduzir as regras dos arquivos do projeto.
