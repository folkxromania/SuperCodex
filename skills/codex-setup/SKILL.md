---
name: codex-setup
description: Diagnostica e configura projetos para Codex, escolhendo AGENTS.md, Skills, MCP, hooks ou automações conforme o problema e a superfície instalada.
---

# Codex Setup

1. Identifique qual comportamento deve ocorrer, em qual cliente e com qual escopo de projeto ou usuário. Detecte sistema, shell e versão quando interferirem no resultado. Examine as instruções, configurações e comandos que podem determinar esse comportamento. Omita valores de credenciais e tokens.
2. Associe cada necessidade ao recurso apropriado.
   - Convenções compartilhadas e comandos reais ficam no `AGENTS.md` do projeto. Fluxos reutilizáveis ficam em Skills.
   - Configuração de projeto reside em `.codex/config.toml` quando o cliente e a confiança do projeto a suportarem.
   - Dados externos entram por um conector ou MCP com permissões adequadas. Teste primeiro uma operação de leitura.
   - Regras mecânicas existentes cabem em scripts de CI ou hooks compatíveis. Para recorrência, verifique as tarefas agendadas na interface disponível ou o mecanismo de CI já mantido pelo projeto.
3. Confirme sintaxe e disponibilidade na documentação oficial da superfície instalada. Para componentes externos, informe procedência, versão ou commit, dependências transitivas, licença, permissões e custo conhecido. Peça autorização antes de instalar.
4. Execute as alterações pedidas com escopo mínimo. Preserve chaves existentes, aprovações, sandbox e controles de confiança. Para automações autorizadas, defina gatilho, destino, permissões, comportamento em caso de falha e como desativar.
5. Valide a sintaxe com o cliente ou parser aplicável e confirme o comportamento no cliente alvo. Para Skills, consulte o inventário do cliente ou `skills/list` no App Server disponível e confira o nome habilitado e o caminho carregado. Ao verificar uma Skill global, use um projeto de controle sem cópia local da Skill. Se a superfície alvo estiver indisponível, informe qual evidência foi possível obter. Registre o resultado e os passos de reversão quando houver alteração.

Implementação independente inspirada no [Claude Code Setup, da Anthropic](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/claude-code-setup), Apache-2.0.
