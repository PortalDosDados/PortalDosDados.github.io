# Dione Nascimento · Engenharia & Dados Industriais

Portfólio profissional de **Dione Nascimento**, especialista em Dados Industriais, Automação e Engenharia de Confiabilidade com 15 anos de atuação no chão de fábrica e setor siderúrgico.

🌐 **Site no ar:** [https://portaldosdados.github.io](https://portaldosdados.github.io)

---

## 🎯 Sobre o Projeto

Este repositório contém o portfólio profissional desenvolvido por Dione Nascimento. A interface foi construída seguindo a estética **Industrial Tech / Blueprint**, com alto contraste, telemetria operacional e cards estruturados de estudos de caso (Problema → Solução → Resultado).

---

## 📂 Estrutura de Pastas e Arquivos

```text
├── .github/
│   └── workflows/
│       └── deploy.yml           # CI/CD: Quality Gate (testes) e deploy automatizado no Pages
├── assets/
│   ├── css/
│   │   └── main.css             # Estilos compartilhados e temas base
│   ├── cv/
│   │   └── Dione_Nascimento_CV.pdf # Currículo profissional para download (sanitizado)
│   ├── docs/
│   │   └── artigo-seis-sigma-sinterizacao-abm-2025.pdf # Artigo técnico publicado na ABM Week
│   ├── img/
│   │   ├── EU.jpg               # Foto profissional de perfil
│   │   ├── favicon.svg          # Favicon vetorial com monograma DN
│   │   └── videos/              # Capas e miniaturas de aulas práticas do YouTube
│   └── js/
│       ├── app.js               # Lógica interativa: tema, filtros, carrossel e lazy player
│       ├── theme-init.js        # Aplica o tema salvo antes da renderização (evita flash)
│       └── tailwind.config.js   # Tema Tailwind (Industrial Tech) da página principal
├── data/
│   └── content.js               # Base de dados estruturada de projetos e experiências
├── tests/                       # Bateria de testes automatizados com node:test
│   ├── build.test.js            # index.html e curriculo.html sincronizados com src/
│   ├── content.test.js          # Consistência da base de dados do portfólio
│   └── paginas-refs.test.js     # Referências locais válidas e sem <script>/<style> inline
├── .gitattributes               # Normalização de quebras de linha
├── .gitignore                   # Exclusão de arquivos de SO, IDE e temporários
├── .nojekyll                    # Instrução para o GitHub Pages ignorar o Jekyll
├── 404.html                     # Página 404 customizada
├── GEMINI.md                    # Governança de IA e diretrizes modulares (.gemini/rules/)
├── index.html                   # GERADO: Portfólio de Soluções & Consultor
├── curriculo.html               # GERADO: Currículo Detalhado (15 anos de indústria)
├── package.json                 # Scripts: build, build:check, test
├── scripts/
│   └── build.js                 # Monta index.html e curriculo.html a partir de src/
├── src/
│   ├── index.template.html      # Esqueleto do Portfólio de Soluções
│   ├── curriculo.template.html  # Esqueleto do Currículo Detalhado
│   └── partials/                # head, header, header-curriculo, hero, telemetria, projetos,
│                                # videos, contato, experiencia, habilidades, formacao, footer
├── LICENSE                      # Licença oficial MIT
├── robots.txt                   # Diretrizes para indexadores de busca
├── sitemap.xml                  # Mapa do site para SEO
└── README.md                    # Documentação do repositório
```

---

## 🧩 Como Editar as Páginas Principais

Os arquivos `index.html` e `curriculo.html` são gerados a partir de `src/`. Para alterar uma seção, edite o partial correspondente em `src/partials/` e rode:

```bash
node scripts/build.js          # regenera index.html e curriculo.html
node scripts/build.js --check  # valida sincronia com src/ (usado no CI)
```

Faça commit dos arquivos gerados junto com as alterações em `src/`, pois o GitHub Pages publica a raiz do repositório.

---

## 🛠️ Tecnologias Utilizadas

- **Frontend & Layout:** HTML5 semântico, Tailwind CSS com tema *Industrial Tech* customizado.
- **Tipografia & Ícones:** Inter, JetBrains Mono e Google Material Symbols Outlined.
- **Integrações de Dados & TO:** Power BI (DAX), Python (Pandas), SQL (PostgreSQL/MySQL), Power Apps, Power Automate, Pentaho (PDI), Google Apps Script, SAP, MES e SGI.
- **Hospedagem & CI/CD:** GitHub Pages automatizado via GitHub Actions (`.github/workflows/deploy.yml`).

---

## 🚀 Como Executar Localmente

Como se trata de uma aplicação estática moderna, não há necessidade de etapas pesadas de build ou Node modules:

1. Clone o repositório:
   ```bash
   git clone https://github.com/PortalDosDados/PortalDosDados.github.io.git
   cd PortalDosDados.github.io
   ```

2. Inicie um servidor HTTP local simples:
   ```bash
   # Com Python:
   python -m http.server 8000

   # Ou com Node.js (se tiver npx):
   npx serve .
   ```

3. Acesse no navegador:
   `http://localhost:8000`

---

## 🧪 Testes Automatizados & Qualidade

O projeto adota o executor nativo de testes do Node.js (`node:test`), sem necessidade de instalar dependências pesadas:

```bash
# Executa a verificação do build + toda a bateria de testes:
npm test

# Ou apenas os testes:
node --test tests/*.test.js
```

Os testes cobrem:
- **`tests/content.test.js`**: Valida a consistência de categorias, projetos, atributos e links da base de dados do portfólio.
- **`tests/build.test.js`**: Garante que `index.html` e `curriculo.html` estão sincronizados com `src/` e que nenhum partial ficou órfão.
- **`tests/paginas-refs.test.js`**: Garante que scripts/estilos locais referenciados existem e que as páginas não têm `<script>`/`<style>` inline (exceto JSON-LD).

---

## 🔄 Deploy e CI/CD

O deploy é protegido por **Quality Gate automatizado**:
- Qualquer alteração enviada via `git push origin main` ou `Pull Request` dispara o workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
- A pipeline primeiro verifica se `index.html` e `curriculo.html` estão sincronizados com `src/` (`node scripts/build.js --check`) e executa a bateria de testes automatizados. O deploy no GitHub Pages só ocorre se tudo for aprovado com sucesso.

---

## 📜 Licença

Distribuído sob a licença **MIT**. Consulte [`LICENSE`](LICENSE) para mais informações.

---

## 📬 Contato Profissional

- **E-mail:** [contatoportaldosdados@gmail.com](mailto:contatoportaldosdados@gmail.com)
- **LinkedIn:** [linkedin.com/in/dione-nascimento-37287a233](https://www.linkedin.com/in/dione-nascimento-37287a233/)
- **GitHub:** [github.com/PortalDosDados](https://github.com/PortalDosDados)
- **YouTube:** [youtube.com/@Portal_dos_Dados](https://www.youtube.com/@Portal_dos_Dados)
