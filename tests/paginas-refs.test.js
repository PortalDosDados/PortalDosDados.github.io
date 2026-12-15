const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT_DIR = path.resolve(__dirname, '..');
const PAGINAS = [
  'index.html',
  'curriculo.html',
  '404.html',
];

describe('Referências locais, política Zero Inline e hardening das páginas', () => {
  PAGINAS.forEach((pagina) => {
    const html = fs.readFileSync(path.join(ROOT_DIR, pagina), 'utf8');
    const dir = path.dirname(path.join(ROOT_DIR, pagina));

    test(`${pagina}: todos os scripts/estilos locais referenciados existem`, () => {
      const refs = [...html.matchAll(/<(?:script|link)\b[^>]*?(?:src|href)="([^"]+)"/g)]
        .map((m) => m[1])
        .filter((u) => !/^(https?:)?\/\//.test(u) && !u.startsWith('#') && !u.startsWith('mailto:') && !u.startsWith('data:'));
      for (const ref of refs) {
        const cleanRef = ref.split('#')[0].split('?')[0];
        const alvo = cleanRef.startsWith('/')
          ? path.resolve(ROOT_DIR, cleanRef.slice(1))
          : path.resolve(dir, cleanRef);
        assert.ok(fs.existsSync(alvo), `${pagina}: referência quebrada -> ${ref}`);
      }
    });

    test(`${pagina}: não contém <script>, <style> ou handlers on* inline (exceto JSON-LD)`, () => {
      const inlineScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)].filter(
        ([, attrs, body]) => !/\bsrc=/.test(attrs) && !/application\/ld\+json/.test(attrs) && body.trim() !== ''
      );
      assert.equal(inlineScripts.length, 0, `${pagina}: ${inlineScripts.length} script(s) inline encontrado(s)`);
      assert.doesNotMatch(html, /<style\b/i, `${pagina}: contém <style> inline`);
      assert.doesNotMatch(html, /<[^>]+\son[a-z]+\s*=/i, `${pagina}: contém atributo de evento inline (on*=)`);
    });

    test(`${pagina}: declara Referrer-Policy e Content-Security-Policy sem script unsafe-inline`, () => {
      assert.match(
        html,
        /<meta\s+name="referrer"\s+content="strict-origin-when-cross-origin"/i,
        `${pagina}: falta meta referrer strict-origin-when-cross-origin`
      );
      const cspMatch = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i);
      assert.ok(cspMatch, `${pagina}: falta meta Content-Security-Policy`);
      const cspContent = cspMatch[1];
      const scriptSrcMatch = cspContent.match(/script-src\s+([^;]+)/i);
      assert.ok(scriptSrcMatch, `${pagina}: CSP sem diretiva script-src`);
      assert.doesNotMatch(
        scriptSrcMatch[1],
        /unsafe-inline|unsafe-eval/i,
        `${pagina}: script-src não deve permitir unsafe-inline ou unsafe-eval`
      );
    });

    test(`${pagina}: todos os links target="_blank" possuem rel="noopener noreferrer"`, () => {
      const blankLinks = [...html.matchAll(/<a\b[^>]*\btarget="_blank"[^>]*>/gi)].map((m) => m[0]);
      for (const tag of blankLinks) {
        const relMatch = tag.match(/\brel="([^"]+)"/i);
        assert.ok(relMatch, `${pagina}: link target="_blank" sem atributo rel -> ${tag}`);
        const tokens = relMatch[1].toLowerCase().split(/\s+/);
        assert.ok(
          tokens.includes('noopener') && tokens.includes('noreferrer'),
          `${pagina}: link target="_blank" sem noopener noreferrer -> ${tag}`
        );
      }
    });
  });
});
