#!/usr/bin/env node
'use strict';
// Складання: копіює src/ у build/lib/ і створює виконувані файли build/hello (POSIX)
// та build/hello.cmd (Windows). Очищає лише власний каталог build/.
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const buildDir = path.join(root, 'build');
const libDir = path.join(buildDir, 'lib');

fs.rmSync(buildDir, { recursive: true, force: true });
fs.mkdirSync(libDir, { recursive: true });

for (const f of fs.readdirSync(path.join(root, 'src'))) {
  if (f.endsWith('.js')) fs.copyFileSync(path.join(root, 'src', f), path.join(libDir, f));
}

const posix = path.join(buildDir, 'hello');
fs.writeFileSync(posix, "#!/usr/bin/env node\n'use strict';\nrequire('./lib/index.js').main();\n");
fs.chmodSync(posix, 0o755);
fs.writeFileSync(path.join(buildDir, 'hello.cmd'), '@echo off\r\nnode "%~dp0hello" %*\r\n');

console.log('Build complete: build/hello, build/hello.cmd');
