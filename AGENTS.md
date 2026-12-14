# Repository Guidelines

## Estrutura do projeto

Cada Skill tem uma pasta em skills/ e um arquivo SKILL.md como ponto de entrada. As cinco Skills especializadas podem ser usadas sozinhas. super-codex consulta as Skills aplicáveis a uma tarefa composta. Os scripts PowerShell de exemplo no README.md chamam os utilitários Node.js em scripts/. O README também registra a origem dos fluxos, a compatibilidade e os cenários verificados.

## Comandos de desenvolvimento

- `node .\scripts\validar.mjs --estatico` verifica os seis arquivos de entrada e as rotas do coordenador.
- `node .\scripts\validar.mjs $codexExe` consulta o App Server do executável informado para conferir a descoberta das Skills de origem.
- `node .\scripts\instalar-global.mjs --verificar` verifica conflitos antes de copiar para o perfil do usuário.

Use Node.js e execute os comandos na raiz do projeto. Consulte o README para definir o caminho do Codex e testar a descoberta global.

## Estilo e nomenclatura

Use português brasileiro nas instruções e mantenha os nomes das Skills em minúsculas, separados por hífens. O campo `name` deve corresponder ao nome da pasta. Use `description` para indicar quando a Skill se aplica. Escreva scripts ESM em arquivos `.mjs`, com dois espaços de indentação e módulos nativos do Node.js.

## Testes e revisão

Execute a validação estática após editar uma Skill. Exercite um pedido representativo para cada fluxo alterado e registre a evidência e as etapas pendentes. Para alterações de roteamento, teste uma tarefa composta e confira quais especialistas foram selecionados. Em uma proposta de mudança, descreva o comportamento alterado, inclua o resultado dos testes e vincule a issue quando houver.

## Configuração e segurança

Preserve configurações existentes, permissões e controles de confiança. Documente a origem e a licença de material externo. Solicite autorização antes de instalar dependências, plugins ou ferramentas de terceiros.
