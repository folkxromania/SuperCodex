---
name: super-codex
description: Coordena as Skills do SuperCodex quando invocada ou quando a entrega depende de resultados de mais de uma especialidade, como confirmar uma API antes de implementar e verificar uma interface.
---

# SuperCodex

Escolha a menor combinação de Skills que entrega o pedido. Para cada especialista, identifique a pergunta a resolver e qual decisão ou verificação depende da resposta. Respeite pedidos explícitos de uso. Resolva os caminhos pelo inventário do Codex ou pela pasta irmã da Skill e leia o `SKILL.md` selecionado antes de aplicar o fluxo. Se algum arquivo estiver ausente, informe a limitação e execute as etapas viáveis.

| Necessidade | Skill |
| --- | --- |
| Confirmar fatos externos, documentação, versões ou fontes | `$agent-reach` |
| Definir arquitetura, invariantes, testes ou revisão | `$elephant-goldfish` |
| Implementar ou simplificar código preservando comportamento | `$ponytail` |
| Decidir e verificar experiência visual e interações | `$unslop` |
| Configurar o Codex, integrações ou recorrência | `$codex-setup` |

Ordene as etapas pelas dependências. Se uma versão determina qual API usar, confirme a versão instalada e a API suportada antes de implementar. Para uma mudança em um fluxo visual existente, use a observação inicial para orientar a implementação e repita a interação depois. Quando uma informação continuar incerta, identifique a decisão afetada e avance nas etapas que independem dela. Use subagentes quando houver trabalho independente ou revisão isolada e a delegação for permitida.

Entregue um resultado integrado com as decisões que afetaram a entrega, as evidências e o que ficou pendente. A seleção de uma Skill preserva o escopo, as permissões e as exigências de aprovação do pedido.
