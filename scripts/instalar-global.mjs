import { constants } from 'node:fs';
import { copyFile, lstat, mkdir, readFile, rmdir } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const origem = fileURLToPath(new URL('../skills/', import.meta.url));
const destino = join(homedir(), '.agents', 'skills');
const nomes = [
  'agent-reach', 'codex-setup', 'elephant-goldfish',
  'ponytail', 'super-codex', 'unslop',
];

async function consultarEntrada(caminho) {
  try {
    return await lstat(caminho);
  } catch (erro) {
    if (erro.code !== 'ENOENT') throw erro;
  }
}

async function estado(nome) {
  const fonte = join(origem, nome, 'SKILL.md');
  const conteudo = await readFile(fonte);
  const pasta = join(destino, nome);
  const arquivo = join(pasta, 'SKILL.md');
  const entrada = await consultarEntrada(pasta);
  if (!entrada) return { nome, fonte, pasta, arquivo, existente: false };

  const atual = entrada.isDirectory() && await consultarEntrada(arquivo);
  if (!atual || !atual.isFile() || !conteudo.equals(await readFile(arquivo))) {
    throw new Error(`Já existe uma entrada diferente em ${pasta}. Revise o conflito antes de instalar.`);
  }
  return { nome, existente: true };
}

const pacote = await Promise.all(nomes.map(estado));
if (process.argv.includes('--verificar')) {
  for (const { nome, existente } of pacote) {
    console.log(`${nome}: ${existente ? 'já instalada' : 'disponível para copiar'}`);
  }
  console.log(destino);
  process.exit(0);
}

await mkdir(destino, { recursive: true });
for (const { nome, fonte, pasta, arquivo, existente } of pacote) {
  if (existente) {
    console.log(`Já instalada: ${nome}`);
    continue;
  }

  await mkdir(pasta);
  try {
    await copyFile(fonte, arquivo, constants.COPYFILE_EXCL);
  } catch (erro) {
    await rmdir(pasta).catch(() => {});
    throw erro;
  }
  console.log(`Instalada: ${nome}`);
}
console.log(destino);
