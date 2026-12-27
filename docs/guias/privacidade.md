# Privacidade e consentimento

O responsável informado é Luxe Beauty — Janice, com contato pelo WhatsApp +55 47 98837-1308. O endereço comercial é Rua Attílio Vinotti, 81, Boehmerwald, Joinville, SC, CEP 89235-300. Identificadores empresariais ou encarregados não informados não são adicionados.

A política integrada fica em src/components/analytics/privacy-policy.tsx e os dados do responsável em src/config/privacy.ts. O rodapé oferece revisão de preferências e política em diálogo. Eventos internos usam o prefixo luxe-beauty:.

A chave luxe-beauty-consent-v1 guarda categorias, instante, versão e assinatura da configuração por até 180 dias. Dados inválidos, expirados, futuros ou de outra configuração exigem nova escolha. Não guarda nome, telefone ou conteúdo de conversas. Registros do projeto anterior não são reutilizados.

Integrações opcionais só carregam quando existem IDs reais, chave de ativação e autorização da categoria. O painel oferece Aceitar, Recusar e Personalizar. Sem configuração, a interface informa que as categorias opcionais estão desativadas e impede sua seleção; aceitar nunca habilita ferramentas indisponíveis. Uma integração futura invalida a escolha anterior e exige uma nova decisão. Revogação impede novos eventos de medição. Testes em tests/unit verificam preferências, ativação e isolamento de categorias.

WhatsApp, Instagram e Google Maps são destinos externos, abertos em nova aba. As práticas de atendimento e retenção devem ser mantidas compatíveis com a política publicada. Não há cadastro, conta de usuário ou pagamento no site.
