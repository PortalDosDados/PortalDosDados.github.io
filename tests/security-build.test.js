const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { render } = require('../scripts/build');

describe('Segurança do compilador de templates (scripts/build.js)', () => {
  test('bloqueia diretiva @include com path traversal fora de src/', () => {
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dione-build-sec-'));
    const tempTemplate = path.join(tempDir, 'traversal.template.html');
    fs.writeFileSync(tempTemplate, '<!-- @include ../package.json -->\n', 'utf8');
    try {
      assert.throws(
        () => render(tempTemplate),
        /Include fora de src\/ bloqueado/,
        'Esperava bloqueio de include apontando para fora de src/'
      );
    } finally {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });
});
