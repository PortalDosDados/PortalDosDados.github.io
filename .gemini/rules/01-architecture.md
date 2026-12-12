# 01 - Arquitetura & Estrutura de Diretórios
[AGENTS.md] [scripts/build.js] [tests/paginas-refs.test.js]

## Mapa de Responsabilidades
- `src/index.template.html`: Esqueleto principal do portfólio com diretivas `@include` [scripts/build.js:17].
- `src/curriculo.template.html`: Esqueleto do currículo detalhado com diretivas `@include` [scripts/build.js].
- `src/partials/`: Fragmentos HTML modulares (head, header, hero, projetos, videos, contato, etc.) [README.md].
- `scripts/build.js`: Compilador nativo que gera `index.html` e `curriculo.html` na raiz [scripts/build.js].
- `index.html` e `curriculo.html`: Artefatos gerados; commit obrigatório junto com `src/` [AGENTS.md:9-10].
- `assets/js/`: Scripts client-side (`app.js`, `theme-init.js`, `tailwind.config.js`).
- `data/content.js`: Base de dados JS desacoplada do portfólio [README.md].
- `tests/`: Bateria de testes automatizados com `node:test` [README.md].

## Fronteiras de Acoplamento
- [DIRETRIZ] Manter a base de dados (`data/content.js`) desacoplada da lógica de interface (`assets/js/app.js`).

## Regras de Arquitetura
- [DIRETRIZ] SEMPRE editar fragmentos em `src/partials/` e executar `node scripts/build.js` [AGENTS.md:9].
- [DIRETRIZ] SEMPRE incluir no commit tanto o arquivo de origem em `src/` quanto o `index.html` gerado [AGENTS.md:10].
- [DIRETRIZ] SEMPRE garantir que scripts e estilos locais referenciados existam no disco físico [tests/paginas-refs.test.js:18-26].
- [DIRETRIZ] NUNCA editar `index.html` diretamente na raiz [AGENTS.md:9].
