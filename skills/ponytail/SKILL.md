---
name: ponytail
description: Simplifica implementação ou refatoração de código e reduz o contexto de trabalho sem perder requisitos, clareza ou cobertura de regressões.
---

# Ponytail

1. Identifique o ponto de entrada real, os chamadores e o comportamento que eles precisam preservar. Escolha o caso de borda mais exposto pela mudança e confira se o teste mais próximo o cobre. Use buscas dirigidas por símbolo e amplie a leitura conforme os efeitos nos chamadores.
2. Compare as opções em ordem de custo de manutenção. Use um mecanismo já presente no projeto, uma API padrão ou uma alteração local simples. Introduza uma abstração ou dependência só quando houver um ganho concreto no escopo solicitado.
3. Preserve contratos, erros, dados antigos e garantias de segurança. Em alterações de estado, verifique o que acontece após falha parcial, repetição ou concorrência, quando aplicável. Prefira código legível mesmo quando uma expressão mais curta estiver disponível.
4. Execute a mesma verificação focada antes e depois quando a mudança precisar demonstrar equivalência. Em uma correção, verifique o comportamento que muda e o contrato que deve sobreviver. Rode verificações mais amplas se a mudança atingir um caminho compartilhado. Para otimização de desempenho, compare a mesma carga antes e depois. Informe economia de tokens apenas com contagem observada em execuções comparáveis.
5. Resuma o comportamento entregue, a evidência e qualquer verificação que ficou pendente.

Implementação independente inspirada em [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail), MIT.
