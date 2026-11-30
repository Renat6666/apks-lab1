#!/usr/bin/env node
'use strict';
// Команда check: перевіряє агента, структуру, workflow, складання і тести.
// Файли проєкту не змінює (тимчасовий build/ ігнорується Git). Код виходу 0 — усе гаразд, 1 — є помилки.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const rel = (p) => path.join(root, p);
const read = (p) => (fs.existsSync(rel(p)) ? fs.readFileSync(rel(p), 'utf8') : '');
const isWin = process.platform === 'win32';
let failed = 0;

function check(name, ok) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
  if (!ok) failed += 1;
}

function run(cmd, args) {
  const r = spawnSync(cmd, args, { cwd: root, encoding: 'utf8', shell: isWin });
  return { code: r.status, out: `${r.stdout || ''}${r.stderr || ''}` };
}

// 1. Manifest агента
const manifest = read('.github/agents/build-engineer.agent.md');
for (const s of ['# Роль', '# Заборонені дії', '# Критерії успішного завершення']) {
  check(`manifest містить розділ «${s.slice(2)}»`, manifest.includes(s));
}

// 2. Skills
for (const skill of ['project-scaffold', 'build-and-test', 'github-actions']) {
  const t = read(`.github/skills/${skill}/SKILL.md`);
  for (const s of ['## Коли застосовувати', '## Вхідні дані', '## Перевірки']) {
    check(`skill ${skill}: є «${s.slice(3)}»`, t.includes(s));
  }
}

// 3. Commands і порядок оркестратора
const commands = ['git-init', 'create-project', 'create-build', 'create-actions', 'check'];
for (const c of [...commands, 'init']) {
  check(`command ${c} існує`, fs.existsSync(rel(`.github/prompts/${c}.prompt.md`)));
}
const init = read('.github/prompts/init.prompt.md');
const pos = commands.map((c) => init.indexOf(`[${c}]`));
check('init викликає commands у правильному порядку',
  pos.every((p) => p >= 0) && pos.every((p, i) => i === 0 || p > pos[i - 1]));

// 4. Workflow
const ciText = read('.github/workflows/ci.yml');
let ci = null;
try { ci = require('js-yaml').load(ciText); } catch (e) { ci = null; }
check('ci.yml — валідний YAML', !!ci && typeof ci === 'object');
const job = ci && ci.jobs && Object.values(ci.jobs)[0];
const oses = (job && job.strategy && job.strategy.matrix && job.strategy.matrix.os) || [];
for (const os of ['ubuntu-latest', 'windows-latest', 'macos-latest']) {
  check(`ci.yml містить ${os}`, oses.includes(os));
}
check('ci.yml запускає на push і pull_request', !!ci && !!ci.on && 'push' in ci.on && 'pull_request' in ci.on);
const runs = ((job && job.steps) || []).filter((s) => s.run).map((s) => s.run).join('\n');
check('ci.yml запускає ci.sh та ci.bat', runs.includes('ci.sh') && runs.includes('ci.bat'));
check('ci.yml не містить прямих npm/node/jest', !/\b(npm|node|jest)\b/.test(runs));
check('ci.yml без secrets', !/secrets\./.test(ciText));

// 5. .gitignore
const gi = read('.gitignore').split(/\r?\n/);
for (const line of ['node_modules/', 'build/']) {
  check(`.gitignore містить ${line} (рівно один раз)`, gi.filter((l) => l.trim() === line).length === 1);
}

// 6. Складання
const b = run('npm', ['run', 'build']);
check('npm run build', b.code === 0);
check('виконуваний файл build/hello створено', fs.existsSync(rel('build/hello')) && fs.existsSync(rel('build/hello.cmd')));
const h = run('node', ['build/hello']);
check('build/hello друкує «Hello, World!»', h.code === 0 && h.out.includes('Hello, World!'));

// 7. Тести
const t = run('npm', ['test']);
check('npm test: усі тести пройдено', t.code === 0 && /Tests:\s+\d+ passed/.test(t.out) && !/failed/.test(t.out));
check('тест BasicAddition знайдено і пройдено', /✓ BasicAddition|√ BasicAddition/.test(t.out));

// 8. Git: build/node_modules ігноруються, у індексі немає секретів
const ign = run('git', ['check-ignore', 'build/', 'node_modules/']);
check('git ігнорує build/ і node_modules/', ign.code === 0 && ign.out.includes('build/') && ign.out.includes('node_modules/'));
const files = run('git', ['ls-files']).out.split(/\r?\n/).filter(Boolean);
check('у Git немає build/ та node_modules/', !files.some((f) => /^(build|node_modules)\//.test(f)));
// Шаблони збираються з частин, щоб сам check.js не збігався з ними.
const secretRe = new RegExp([
  'gh' + 'p_[A-Za-z0-9]{20,}',
  'github' + '_pat_[A-Za-z0-9_]{20,}',
  'AK' + 'IA[0-9A-Z]{16}',
  '-----BEGIN [A-Z ]*PRIVATE ' + 'KEY-----',
  'np' + 'm_[A-Za-z0-9]{30,}',
].join('|'));
const leaked = files.filter((f) => !f.startsWith('node_modules/') && fs.existsSync(rel(f)) && secretRe.test(read(f)));
check('у репозиторії немає секретів', leaked.length === 0 && !files.some((f) => /(^|\/)\.env$/.test(f)));

console.log(failed === 0 ? 'ALL CHECKS PASSED' : `${failed} CHECK(S) FAILED`);
process.exit(failed === 0 ? 0 : 1);
