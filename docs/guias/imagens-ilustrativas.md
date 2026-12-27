# Imagens ilustrativas do comparador

## Procedência e uso

Em 9 de dezembro de 2026, o proprietário autorizou a criação de imagens com aparência fotográfica para a seção de antes e depois. A geração utilizou a ferramenta integrada image_gen; não houve uso da CLI ou de uma chave de API local. A segunda imagem foi editada a partir da primeira para manter o enquadramento e o ambiente.

As cenas são ilustrativas, geradas por IA, e **não representam um atendimento realizado pela Fritz**. A procedência é preservada nesta documentação técnica. A pedido do proprietário, a interface não exibe o texto explicativo de origem. Não usar as imagens como comprovação de resultado, depoimento, caso de cliente ou garantia comercial.

## Arquivos finais

- `src/assets/images/pages/home/before-after/sofa-antes-ilustrativo.webp`
- `src/assets/images/pages/home/before-after/sofa-depois-ilustrativo.webp`

WebP com 1536 × 1024 pixels, otimizado a partir das saídas originais, sem alteração adicional da composição. A aplicação importa os arquivos como módulos e utiliza next/image. Conteúdo em `src/sections/home/before-after/before-after.content.ts`.

## Prompt: antes

```text
Use case: photorealistic-natural. Asset type: website upholstery-cleaning comparison, BEFORE photograph. Create a highly natural documentary photograph of a modern light cool-gray woven-fabric three-seat sofa in a modest well-kept Brazilian apartment living room, neutral pale gray wall, light natural wood floor, soft window light from the left. Sofa has three seat cushions and three back cushions, simple straight arms, slim black legs. Mild but clearly visible realistic household grime, gray-brown water stains and patchy wear marks on the seat cushions and armrest; plausible everyday use, not excessive filth. Front view from a very slight left angle, camera on tripod at seat-back height, 35mm look, horizontal 3:2 composition. Entire sofa centered fully in frame with a little floor below and wall above; background restrained. Fine textile weave, small natural fabric creases, subtle sensor grain, real soft shadows, understated photography rather than a polished CGI showroom. No people, no hands, no cleaning tools, no extra cushions, no logos, no text, no labels, no watermark. This is an illustrative scene, not evidence of an actual customer service. The matching cleaned AFTER variant will be edited from this image, so use clear stable geometry.
```

## Prompt: depois

Entrada: imagem ilustrativa anterior, usada como alvo da edição.

```text
Use case: precise-object-edit. Edit target: the supplied generated illustrative BEFORE sofa photograph. Produce the matching AFTER photograph of this EXACT same light-gray sofa after careful upholstery cleaning. Change ONLY the surface grime, water stains and brownish marks on the sofa upholstery: remove those stains, show the original uniform cool-gray textile, while retaining every seam, cushion shape, slight natural sag, wrinkle and realistic woven texture. Keep EXACTLY the same framing, camera angle, sofa position and dimensions, wall, window, curtains, floorboards, lighting, exposure, shadows and colors of everything else. Do not restyle the room or sofa. The clean sofa should still look naturally used, not brand new or digitally plastic. No sharpening halos, no exaggerated brightening, no smooth CGI surfaces. No people, tools, text, labels, logos or watermark. Same horizontal 3:2 image dimensions. This is an explicitly illustrative generated comparison, not an actual Fritz customer project.
```

## Substituição por fotos reais

Obter autorização e um par do mesmo estofado, com perspectiva e enquadramento compatíveis. Trocar os imports e os textos alternativos. Atualizar a procedência documentada quando a nova origem estiver comprovada. O controle deslizante não modifica as fotografias; revela a camada anterior sobre a posterior e responde a toque, mouse e teclado.

## Serviços Luxe Beauty — resultados finalizados

Cílios e sobrancelhas reutilizam fotografias reais fornecidas pelo usuário, sem retoques: hero/trabalho-4.webp e hero/trabalho-3.webp. A foto de epilação foi criada com a ferramenta integrada image_gen, exportada como services/epilacao.webp. Representa uma cena genérica de pele das pernas, sem alegação de atendimento realizado pela Luxe Beauty. As tentativas com instrumentos e a geração inicial com acabamento publicitário foram descartadas. Por pedido expresso, nenhum rótulo de procedência aparece na interface, nos alts ou no ARIA. Não usar como comprovação de resultado específico ou caso de cliente.

Prompt final da epilação:

Original natural smartphone-style photograph showing the finished appearance of an adult woman's freshly waxed lower legs, for a beauty service card. Landscape 3:2. Frame only two lower legs from mid-calf to ankle resting naturally side by side on a clean white treatment bed, no face or intimate areas. Focus on ordinary hair-free skin with authentic pores, a few subtle natural freckles, normal tiny imperfections, realistic tonal variation; skin must not be plastic, polished, unnaturally shiny or airbrushed. Medium close crop, gentle side daylight, neutral everyday room, slightly imperfect candid camera framing and subtle phone sensor grain. Finished result only: no practitioner, no hands, no waxing strip, no applicator, no wax pot, no tools, no products, no before/after, no text, watermark or branding. Do not make a glamorous advertising image; make a credible unretouched ordinary treatment-room photograph. A modest cream towel at one edge can provide context, but no staged decorative elements.

## Retrato real do About

Arquivo: src/assets/images/pages/home/about-fritz/luxe-beauty-retrato-final.png. Fotografia fornecida pelo usuário: WhatsApp Image 2026-12-26 at 12.01.13.jpeg. Ferramenta integrada image_gen, modo background-extraction. Somente o alfa da saída foi redimensionado para 1224×1632 e aplicado aos pixels RGB originais; corte final 1224×1450 exclui a faixa inferior da câmera. Sem filtros ou retoques na pessoa. Importação direta somente no About; outras imagens compartilhadas permanecem intactas.

Prompt: Remove ONLY the tiled room, door and electrical socket behind the woman. Produce a clean PNG cutout with truly transparent alpha. Preserve the exact original woman, face, expression, skin texture, eyes, makeup, teeth, hair, jewelry, pink uniform, embroidery, arms, pose and photographic lighting. Preserve original canvas, framing and position. Do not beautify, invent missing body parts or expand the image. Keep natural fine hair edges. Do not add outlines, shadows, gradients or background. The small camera watermark at the bottom will be excluded by the website crop; do not reconstruct skin beneath it.

## Uniforme branco no About

Arquivo: src/assets/images/pages/home/about-fritz/luxe-beauty-retrato-branco.png. Edição com image_gen integrado a partir do PNG real anterior. A edição serviu de referência para o branco. Finalização restrita à região rosa da roupa abaixo de y=700, com seleção suave por cor e preservação das variações de luminosidade do tecido original, evitando mudanças de geometria. Alfa original preservado. Todos os pixels da parte superior, incluindo rosto, permaneceram iguais ao PNG de origem. Versão rosa mantida.

Prompt: Change ONLY the bright pink uniform to clean natural white fabric. Preserve its cut, puff sleeves, folds, seams, zipper, embroidered logo, realistic shadows and fabric texture. White with natural gray shading. Lock face, smile, teeth, skin texture, makeup, hair, eyes, jewelry, bare arms and pose. Keep identical canvas, framing, silhouette and proportions. Preserve alpha transparency. No background, shadows, outlines, new accessories, text, logos or body parts.

## Restauração do retrato branco

Arquivo: src/assets/images/pages/home/about-fritz/luxe-beauty-retrato-refinado.png. Edição com ferramenta integrada image_gen, usando o PNG branco como alvo e a fotografia original como referência de identidade. Melhorias pedidas pelo usuário: rosto, cabelo e qualidade geral sem perder traços originais. Saída transparente, versão anterior preservada. A restauração não equivale à recuperação comprovada de detalhes ausentes no arquivo original.

Prompt: Subtle professional photographic restoration. Gently improve clarity of real face and hair, reduce phone JPEG softness and noise, balance exposure and white balance, recover natural strand separation and soft highlights. Remove residual pink color contamination on lower hair and garment edges. Preserve original identity, facial structure, face width, eye shape/spacing/color, nose, eyebrows, lips, teeth and smile, expression, age, skin tone, hairline, hairstyle, length, dark roots and blonde highlights. Natural pores and smile lines. No beauty filter, airbrushing, reshaping, younger appearance, enlarged eyes, veneers or added makeup. Keep white uniform, embroidery, zipper, necklace, arms, pose, framing and crop. True transparent alpha, no new objects or background.

## Avaliações Luxe Beauty — fonte e avatares

Em27/12/2026 foram conferidas7 avaliações públicas, nota5,0, no perfil Google Maps da Luxe Beauty: https://www.google.com/maps?cid=4267327924287389344. O link enviado https://g.page/r/CaA-QUsjmDg7EAE/review resolve para o mesmo estabelecimento. Nomes, estrelas e textos foram lidos no DOM público do Google Maps; a avaliação de rogerio rodrigues não contém texto. Os depoimentos anteriores do Fritz foram removidos da fonte ativa. Nenhum texto foi inventado, reatribuído ou reescrito. Os nomes permanecem conforme a grafia publicada, inclusive Criatiane Rodrigues e os nomes em minúsculas. A nota e a contagem são um registro estático dessa data, não uma sincronização automática.

Avatares públicos baixados dos endereços googleusercontent exibidos nas avaliações e salvos em src/assets/images/shared/luxe-beauty/google-reviews; importação como módulos, sem carregamento remoto. Cada card aponta para o perfil público do autor fornecido pelo Maps. A avaliação sem comentário apresenta somente uma descrição factual das5 estrelas, sem criar depoimento. Os comentários do proprietário não foram copiados.
