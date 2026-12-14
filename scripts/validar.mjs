import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const projeto = fileURLToPath(new URL('../', import.meta.url));
const pasta = process.argv[3]
  ? resolve(process.argv[3])
  : join(projeto, 'skills');
const nomes = [
  'agent-reach', 'codex-setup', 'elephant-goldfish',
  'ponytail', 'super-codex', 'unslop',
];

if (process.argv[2] === '--estatico') {
  let falhas = 0;
  for (const nome of nomes) {
    try {
      const conteudo = await readFile(join(pasta, nome, 'SKILL.md'), 'utf8');
      const cabecalho = conteudo.match(/^---\r?\nname: ([a-z0-9-]+)\r?\ndescription: ([^\r\n]+)\r?\n---\r?\n([\s\S]+)/);
      assert(cabecalho?.[1] === nome, 'Frontmatter inválido ou nome diferente da pasta.');
      assert(cabecalho[2].trim() && cabecalho[3].trim(), 'Descrição ou instruções ausentes.');
      if (nome === 'super-codex') {
        for (const especialista of nomes.filter((item) => item !== nome)) {
          assert(cabecalho[3].includes('\`$' + especialista + '\`'), `Rota ausente para ${especialista}.`);
        }
      }
      console.log(`OK ${nome}`);
    } catch (erro) {
      falhas++;
      console.error(`FALHA ${nome}: ${erro.message}`);
    }
  }
  process.exit(falhas ? 1 : 0);
}

const codex = spawn(process.argv[2] || 'codex', ['app-server', '--listen', 'stdio://'], {
  cwd: projeto,
  stdio: ['pipe', 'pipe', 'inherit'],
  windowsHide: true,
});

function enviar(mensagem) {
  codex.stdin.write(JSON.stringify(mensagem) + '\n');
}

const linhas = createInterface({ input: codex.stdout });
try {
  const dados = await new Promise((confirmar, rejeitar) => {
    const limite = setTimeout(() => rejeitar(new Error('App Server sem resposta em 20 segundos.')), 20_000);
    function encerrar(erro, resultado) {
      clearTimeout(limite);
      if (erro) rejeitar(erro);
      else confirmar(resultado);
    }
    codex.on('error', encerrar);
    codex.stdin.on('error', encerrar);
    codex.on('exit', (codigo) => encerrar(new Error(`App Server encerrado com código ${codigo}.`)));
    linhas.on('line', (linha) => {
      try {
        const mensagem = JSON.parse(linha);
        if (![1, 2].includes(mensagem.id)) return;
        if (mensagem.error) return encerrar(new Error(mensagem.error.message));
        if (mensagem.id === 1) {
          enviar({ method: 'initialized' });
          const params = { cwds: [projeto], forceReload: true };
          if (!process.argv[3]) {
            params.perCwdExtraUserRoots = [{ cwd: projeto, extraUserRoots: [pasta] }];
          }
          return enviar({ id: 2, method: 'skills/list', params });
        }
        encerrar(null, mensagem.result.data[0]);
      } catch (erro) {
        encerrar(erro);
      }
    });
    enviar({
      id: 1,
      method: 'initialize',
      params: { clientInfo: { name: 'supercodex-validator', version: '1.0.0' } },
    });
  });

  let falhas = 0;
  for (const nome of nomes) {
    const caminho = join(pasta, nome, 'SKILL.md');
    try {
      const skill = dados.skills.find((item) => item.name === nome && resolve(item.path) === caminho);
      assert(skill?.enabled && skill.description, 'Skill ausente, desabilitada ou sem descrição.');
      console.log(`OK ${nome}`);
    } catch (erro) {
      falhas++;
      console.error(`FALHA ${nome}: ${erro.message}`);
    }
  }
  if (falhas) process.exitCode = 1;
} finally {
  linhas.close();
  codex.stdin.end();
  if (codex.exitCode === null) codex.kill();
}
