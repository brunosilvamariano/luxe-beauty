# Nice / Luxe Beauty

Site da Janice para extensão de cílios, design de sobrancelhas e epilação com cera em Joinville. Atendimento na Rua Attílio Vinotti, 81, Boehmerwald, para clientes do bairro e de bairros próximos, com horário marcado.

[Visitar o site](https://luxebeauty-bice.vercel.app/) · [GitHub](https://github.com/brunosilvamariano/luxe-beauty)

## Desenvolvimento

Node.js 22.22.2, npm 11.15.0, Next.js 16.5.3, React 19.3.0 e TypeScript 5.9.3. Tailwind CSS 4.3.3 com prefixo tw: e CSS por seção; GSAP 3.15.0 para movimento. Fontes Inter, Courgette e Host Grotesk locais e licenciadas. Sem recursos de interface carregados por CDN.

Copie .env.example para .env.local e execute npm ci e npm run dev. SITE_URL define a origem pública. O endereço atual confirmado é https://luxebeauty-bice.vercel.app. SITE_INDEXABLE=false impede indexação; previews também recebem noindex. IDs de medição permanecem opcionais e desativados até configuração real.

## Validação

- npm run check: lint, TypeScript e formatação.
- npm test: configuração, contato, áreas locais, rotas, SEO e consentimento.
- npm run build: compilação de produção.
- node scripts/audit-nice.cjs http://localhost:3000: auditoria do HTML, metadados, CTAs, dados estruturados e arquivos públicos.
- npm audit: dependências instaladas, quando houver acesso ao registro.

## Conteúdo e operação

Contato em src/config/contact.ts. Abrangência em src/content/service-areas.ts. Serviços nas seções home/services; perguntas em home/faq. Avaliações atribuídas e fotos locais em src/content/google-reviews.ts, com links para as fontes. A nota e a contagem são um registro estático, sem sincronização automática. Atualize apenas a partir do perfil real da empresa.

A galeria em home/gallery reúne seis fotografias reais e amplia as imagens em diálogo com navegação por teclado. As fontes do Instagram estão documentadas em docs/fontes-galeria.md. O menu abre no hero e o header permanece fixo após a abertura. O Sobre e o FAQ apresentam o atendimento no Boehmerwald, e a faixa de serviços mantém o movimento aprovado. CTAs externos abrem em nova aba; links internos navegam pelas seções. O rodapé usa a assinatura Uma ideia da Clarideias Digitais.

## Documentação

- [Arquitetura](docs/guias/arquitetura.md)
- [Inventário completo](docs/estrutura-atual.txt)
- [Design Brief](docs/design-brief.md)
- [Auditoria](docs/auditoria-nice.md)
- [Operação](docs/guias/operacao.md)
- [Privacidade](docs/guias/privacidade.md)
- [Dependências](docs/guias/dependencias.md)
- [Tailwind e CSS](docs/guias/tailwind-e-css.md)
- [Direitos de uso](LICENSE.md)

Uma ideia da [Clarideias Digitais](https://www.clarideias.com.br/).
