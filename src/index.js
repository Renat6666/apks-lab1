#!/usr/bin/env node
'use strict';

const { add } = require('./mathops');

function main() {
  console.log('Hello, World!');
  console.log(`2 + 3 = ${add(2, 3)}`);
}

if (require.main === module) {
  main();
}

module.exports = { main };
