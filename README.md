# SuperCodex

Seis Skills em português brasileiro para desenvolvimento com Codex. As instruções ficam em `skills/<nome>/SKILL.md`. Os scripts usam apenas módulos nativos do Node.js.

## Ambiente e plano de implementação

Na máquina analisada, o Windows reportou build 26300 e o PowerShell 5.1. O aplicativo desktop estava no pacote 26.1209.4107.0. O executável do aplicativo reportou Codex CLI 0.177.3 e a instalação local e o daemon reportaram 0.177.4. O shell localizou o executável pelo caminho completo, sem resolução de `codex` pelo PATH. Node.js 24.15.0 e Git 2.54.0 estavam disponíveis.

O plano cobre pesquisa da documentação e das origens, escrita das Skills, verificação individual e disponibilização no escopo do usuário. As Skills usam busca, navegador, MCP e subagentes quando esses recursos estão disponíveis e autorizados. A automação de tarefas fica a cargo da superfície e das permissões do projeto. [Skills do Codex](https://learn.chatgpt.com/docs/build-skills) · [MCP](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) · [Subagentes](https://learn.chatgpt.com/docs/agent-configuration/subagents) · [Tarefas agendadas](https://learn.chatgpt.com/docs/automations?surface=app)

## Compatibilidade e procedência

O SuperCodex contém instruções próprias, com atribuição às origens. A análise de procedência cobriu os repositórios e seus guias, manifestos e licenças pertinentes. O pacote local inclui somente as instruções e os scripts deste projeto. Plugins, hooks e adaptadores dos repositórios analisados exigem autorização antes de uma eventual instalação.

| Origem | Compatibilidade encontrada | Licença de origem e decisão |
| --- | --- | --- |
| [Ponytail](https://github.com/DietrichGebert/ponytail) | Plugin nativo Codex com Skills e dois hooks de ciclo de vida | MIT. Fluxo local de simplificação e medição sem hooks. |
| [Agent Reach](https://github.com/Panniantong/Agent-Reach) | CLI externa com Skill gerada pelo setup para agentes. O projeto cita Codex, e o guia consultado distribui a CLI separadamente. | MIT. Busca nativa e conectores disponíveis cobrem as fontes acessíveis. Canais do upstream ficam fora do pacote. |
| [unslop](https://github.com/heydamir/unslop) | Skill explicitamente compatível com Codex. O upstream lista Playwright e Chromium para capturas e FFmpeg para vídeo. | CC BY 4.0. Revisão visual com ferramentas disponíveis no projeto. |
| [Elephant–Goldfish Model](https://github.com/google/elephant-goldfish-model/blob/main/docs/codex.md) | Plugin nativo no desktop e na CLI, com revisão por subagente em contexto novo | Apache-2.0. Planejamento e revisão com os subagentes disponíveis na sessão. |
| [Claude Code Setup](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/claude-code-setup) | Manifesto publicado para Claude Code. Nenhum adaptador Codex foi identificado no plugin consultado. | Apache-2.0. Diagnóstico equivalente por meio dos mecanismos oficiais do Codex. |

O instalador upstream do Agent Reach alerta sobre um homônimo no PyPI. O guia upstream também contém execução direta de script remoto com alteração da política de execução no Windows. Esses comandos ficaram fora do SuperCodex. O pacote local dispensa credenciais, downloads e APIs pagas. Integrações futuras devem ter versão verificada, dependências revisadas e permissões proporcionais ao uso. [Guia de instalação do Agent Reach](https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/docs/install.md) · [Manifesto Python](https://raw.githubusercontent.com/Panniantong/Agent-Reach/main/pyproject.toml)

## Disponibilizar no Windows

O Codex usa `$HOME/.agents/skills` como diretório de Skills do usuário. Dentro de um projeto, também pode descobrir Skills em `.agents/skills`. A pasta `skills/` deste repositório guarda os arquivos-fonte. [Diretórios de Skills do Codex](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

Abra o PowerShell na raiz do SuperCodex. Rode a verificação de conflitos e, quando o processo tiver acesso de escrita ao perfil de usuário, copie os arquivos locais.

```powershell
node .\scripts\instalar-global.mjs --verificar
node .\scripts\instalar-global.mjs
```

O instalador aceita cópias idênticas já existentes e interrompe em caso de conflito. A sessão que criou este pacote tinha escrita restrita ao workspace e ao diretório temporário, portanto a cópia para `C:\Users\heymu\.agents\skills` ficou pendente. Após copiar, abra uma nova conversa do Codex e selecione a Skill usando `$` no campo de mensagem. Reinicie o cliente se a lista não atualizar. Para reverter, remova apenas as pastas recém-copiadas das Skills que quiser retirar.

## Usar as Skills

As linhas abaixo são mensagens para o Codex.

| Skill | Exemplo |
| --- | --- |
| `$ponytail` | Simplifique este módulo e teste a compatibilidade com os chamadores. |
| `$agent-reach` | Verifique esta afirmação em documentação e notas de versão oficiais. |
| `$unslop` | Revise o checkout em desktop e mobile e registre as verificações. |
| `$elephant-goldfish` | Revise este plano de migração e procure cenários de regressão. |
| `$codex-setup` | Diagnostique onde colocar o lint e como agendar o inventário semanal. |
| `$super-codex` | Revise a interface mobile e confirme alterações de suporte na documentação do framework. |

## Validar

```powershell
# Verificar frontmatter, nomes, conteúdo e rotas do coordenador.
node .\scripts\validar.mjs --estatico

# Listar as Skills de origem pelo App Server com um diretório extra temporário no processo.
$codexExe = Join-Path $env:LOCALAPPDATA 'Programs\OpenAI\Codex\bin\codex.exe'
node .\scripts\validar.mjs $codexExe

# Após instalar, conferir a descoberta pelo diretório global padrão.
node .\scripts\validar.mjs $codexExe (Join-Path $HOME '.agents\skills')
```

Ajuste `$codexExe` caso a instalação local esteja em outro caminho. A listagem usa o método oficial `skills/list`, sem abrir um turno de modelo. [Codex App Server](https://learn.chatgpt.com/docs/app-server#skills)

As seis Skills passaram na verificação estática. O App Server 0.177.4 encerrou com `Could not find home directory` no processo desta sessão, antes de responder à listagem. A descoberta pelo cliente continua pendente.

| Skill | Cenário exercitado nesta sessão |
| --- | --- |
| Ponytail | A troca de `filter().length > 0` por `some()` passou em sete casos de equivalência no Node, sob contrato de array denso e predicado puro. |
| Agent Reach | Busca pública e abertura da documentação oficial confirmaram o diretório de usuário e a coexistência de Skills homônimas. |
| Unslop | Revisão estática detectou overflow, campo sem rótulo associado e contorno de foco removido. Renderização e interação no navegador ficaram pendentes nesse cenário. |
| Elephant–Goldfish | Revisão identificou dois riscos em uma migração `NOT NULL` com backfill e versões mistas. O isolamento efetivo do contexto do revisor não foi medido. |
| Codex Setup | Diagnóstico aplicou CI ao lint e avaliou o agendamento conforme a origem dos dados. O cenário não executou um agendamento ou MCP. |
| SuperCodex | O cenário combinou Unslop e Agent Reach e confirmou a seleção das duas Skills para uma tarefa de análise visual e documentação. |

### Verificação das Skills revisadas

- **Formulário de inscrição.** O SuperCodex selecionou Agent Reach, Elephant–Goldfish, Ponytail e Unslop. A revisão identificou pelo lockfile qual das duas versões documentadas de uma API fictícia o projeto usava. O teste de entrada inválida, correção e envio falhou no código original e passou em memória com a proposta. O HTML do cenário não vinculava o módulo ao evento de envio, então a interação no navegador ficou pendente.
- **Reservas.** A revisão da Elephant–Goldfish reproduziu falhas em quatro cenários de concorrência e erro de envio. A correção proposta passou nesses quatro cenários e nos dois testes existentes em memória.
- **Descoberta.** A validação estática passou nas seis Skills. O App Server listou as seis revisões habilitadas em `.agents/skills` de um projeto temporário. A consulta separada em um projeto sem cópias locais confirmou os caminhos das seis versões instaladas no perfil. Essas cópias globais são anteriores à revisão. O instalador reporta conflito quando o arquivo de origem difere da cópia existente.
