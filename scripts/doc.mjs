#!/usr/bin/env node
// Renders each module's `# @doc` blocks, as `kupcad doc` lists them, into docs/<module>.md:
// one heading per documented def, its signature, what it does, its parameters, what it
// returns and its example. `KUPCAD` names the binary, else `kupcad` on the PATH.

import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const kupcad = process.env.KUPCAD ?? 'kupcad';
const skipped = new Set(['tests', 'examples', 'docs', 'build', 'scripts', 'node_modules']);

/** Every .kup module under `dir`, except the tests, the examples and `main.kup`. */
function modules(dir) {
  const found = [];
  for (const name of readdirSync(dir)) {
    if (name.startsWith('.') || skipped.has(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) found.push(...modules(path));
    else if (name.endsWith('.kup') && name !== 'main.kup') found.push(path);
  }
  return found.sort();
}

function render(module, functions) {
  const lines = [`# ${relative(root, module)}`, ''];
  lines.push(`Import from \`catalog/${relative(root, module)}\`, or from \`catalog\` for what main.kup gathers.`, '');
  for (const f of functions) {
    lines.push(`## ${f.name}`, '', '```kupcad', f.signature, '```', '');
    if (f.doc) lines.push(f.doc, '');
    if (f.params.length > 0) {
      lines.push('| Parameter | Description |', '|---|---|');
      for (const p of f.params) lines.push(`| \`${p.name}\` | ${p.description} |`);
      lines.push('');
    }
    if (f.returns) lines.push(`**Returns:** ${f.returns}`, '');
    if (f.example) lines.push('```kupcad', f.example, '```', '');
  }
  return lines.join('\n');
}

mkdirSync(join(root, 'docs'), { recursive: true });
let total = 0;
for (const module of modules(root)) {
  const schema = JSON.parse(execFileSync(kupcad, ['doc', module], { encoding: 'utf8' }));
  if (schema.functions.length === 0) continue;
  const out = join(root, 'docs', relative(root, module).replace(/\//g, '-').replace(/\.kup$/, '.md'));
  writeFileSync(out, render(module, schema.functions));
  total += schema.functions.length;
  console.log(`${relative(root, out)}: ${schema.functions.length} documented`);
}
console.log(`${total} documented defs`);
