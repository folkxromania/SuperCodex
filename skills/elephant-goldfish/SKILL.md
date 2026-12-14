---
name: elephant-goldfish
description: Planeja mudanças de arquitetura e revisa propostas ou diffs para encontrar regressões, com subagente independente quando autorizado e disponível.
---

# Elephant–Goldfish

## Planejar com contexto

Identifique os contratos e as invariantes que condicionam a decisão. Para cada risco que possa mudar a proposta, descreva a condição em que ela falha, o efeito observável e como verificá-lo. Considere dados existentes, falhas parciais, concorrência, repetição e reversão conforme o caso.

## Verificar achados

Comece pelo artefato fornecido. Para cada achado relevante, indique a localização, o contrato afetado, o menor cenário que demonstra o problema e o resultado esperado e observado. Quando o ambiente permitir, reproduza a falha e, se houver uma correção candidata, rode o mesmo cenário contra ela. Use uma verificação em memória ou em área temporária quando o pedido permitir apenas leitura. Se a execução ficar bloqueada, indique a evidência estática e o que ainda precisa ser reproduzido.

## Revisar em contexto novo

Para uma decisão arquitetural relevante ou revisão independente solicitada, use um subagente nativo de leitura quando permitido. Verifique se o recurso consegue iniciar um contexto de conversa novo sem herdar os turnos do agente principal. Passe a proposta ou o diff, requisitos aceitos, arquivos relevantes e consumidores. Peça achados priorizados com localização, cenário de falha e impacto. Aguarde a resposta e confira os achados contra o código e os testes.

Se o recurso ou a autorização estiver indisponível, faça uma revisão própria identificada como tal quando isso atender ao pedido. Se a independência for requisito, indique a etapa pendente. Preserve incertezas quando faltarem evidências.

## Entregar

Em planejamento, apresente etapas verificáveis e decisões em aberto. Em revisão, comece pelos achados priorizados e vincule cada correção à evidência ou ao teste que demonstra o comportamento.

Implementação independente inspirada no [Elephant–Goldfish Model, do Google](https://github.com/google/elephant-goldfish-model), Apache-2.0.
