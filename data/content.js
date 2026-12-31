/*
  data/content.js — FONTE ÚNICA DE CONTEÚDO DO PORTFÓLIO
  ------------------------------------------------------------------
  Edite aqui projetos, experiências, habilidades e formação.
  Base estruturada alinhada com o currículo e experiência de Dione Nascimento.

  - O conteúdo está organizado por idioma (window.PORTFOLIO.pt).
  - Projetos:
      featured: true   → aparece nos cards grandes de destaque
      category         → usado no filtro ("bi", "python", "mobile")
      links (opcional) → [{ label: "Demo", url: "https://..." }]
*/

const PORTFOLIO = {
  pt: {
    contact: {
      email: 'contatoportaldosdados@gmail.com',
      linkedin: 'https://www.linkedin.com/in/dione-nascimento-37287a233/',
      github: 'https://github.com/PortalDosDados',
      youtube: 'https://www.youtube.com/@Portal_dos_Dados',
      location: 'Fortaleza - CE · Atendimento Brasil e Remoto',
    },

    stats: [
      { value: 15, suffix: '+', label: 'Anos na indústria' },
      { value: 50, suffix: '+', label: 'Soluções de BI e automação' },
    ],

    projectCategories: [
      { id: 'all', label: 'Todos' },
      { id: 'six-sigma', label: 'Seis Sigma & Confiabilidade' },
      { id: 'bi', label: 'Power BI' },
      { id: 'python', label: 'Python & Automação' },
      { id: 'mobile', label: 'Mobile & Flutter' },
    ],

    projects: [
      {
        id: 'seis-sigma-sinterizacao',
        ref: '008-SIXSIGMA-SINTER-AM',
        featured: true,
        category: 'six-sigma',
        title: 'Aumento da Confiabilidade da Sinterização via Seis Sigma — ArcelorMittal',
        coauthors: 'Coautoria: Adriano Ferreira Chotoli & Dione Nascimento Morrone',
        problem:
          'Em 2023, a planta de sinterização registrou Working Ratio de 94,9% (437 horas de paradas emergenciais), impactando o fornecimento de sínter ao Alto-Forno e elevando custos operacionais por conta de microparadas por temperatura e quebras mecânicas severas.',
        solution:
          'Aplicação do ciclo DMAIC com análises estatísticas no Minitab (ANOVA e Box-Plot identificando concentração de 70% de microparadas nos turnos C e D), plano de manutenção RCM/FMEA (substituição de trilhos curvos, selagens e célula de lubrificação) e monitoramento via Power BI.',
        result:
          'Redução de 72% nas horas de parada emergencial (−214h), salto do nível sigma de 1,80 para 2,78 (redução de 83% dos desvios) e superação da meta com 96,0% de Working Ratio (97,2% no 4ºT). Artigo técnico publicado na ABM Week 9ª edição.',
        highlight: '−72% Paradas',
        metrics: [
          { value: '−72%', label: '−214h Emergenciais', tone: 'tertiary' },
          { value: '2,78 σ', label: '+54% Nível Sigma', tone: 'primary' },
          { value: '96,0%', label: 'Meta WR Superada', tone: 'neutral' },
        ],
        tech: ['Seis Sigma (DMAIC)', 'Minitab', 'RCM', 'FMEA', 'Power BI', 'Estatística Industrial'],
        links: [
          {
            label: 'Artigo Técnico (PDF)',
            url: 'assets/docs/artigo-seis-sigma-sinterizacao-abm-2025.pdf',
          },
        ],
        context: 'ArcelorMittal Pecém · ABM Week 2025',
      },
      {
        id: 'dashboard-custos-manutencao',
        ref: '001-BI-CUSTOS-MANUTENCAO',
        featured: true,
        category: 'bi',
        title: 'Dashboard de Custos de Manutenção',
        problem:
          'Projeto de BI iniciado por consultoria e interrompido, com dados descentralizados e bases espalhadas entre MySQL e planilhas Excel manuais.',
        solution:
          'Mapeamento e validação das bases de dados em MySQL e Excel, revisando medidas e regras de negócio existentes. Consolidação da base no MySQL como fonte única de dados, eliminando dependências de planilhas.',
        result:
          'Eliminação de inconsistências causadas por planilhas, aumento da confiabilidade dos indicadores e redução expressiva do tempo necessário para atualização dos dashboards.',
        highlight: 'Fonte Única SQL',
        metrics: [
          { value: '100%', label: 'Base Unificada MySQL', tone: 'primary' },
          { value: 'Zero', label: 'Planilhas Paralelas', tone: 'tertiary' },
          { value: 'DAX', label: 'Regras Auditadas', tone: 'neutral' },
        ],
        tech: ['Power BI', 'DAX', 'MySQL', 'Excel', 'Modelagem Relacional'],
        context: 'Indústria de Alimentos · Consultoria',
      },
      {
        id: 'etl-bi-orcado-realizado-manutencao',
        ref: '009-ETL-BI-ORCADO-REALIZADO',
        featured: true,
        category: 'bi',
        title: 'Pipeline ETL e BI de Orçado × Realizado de Manutenção',
        problem:
          'O controle orçamentário de manutenção dependia de planilhas pesadas e macros VBA legadas, suscetíveis a dupla contagem entre notas fiscais e saídas de almoxarifado, lentidão no processamento mensal (~6 min), ausência de trilha de auditoria e dificuldade para rastrear e justificar desvios item a item.',
        solution:
          'Desenvolvimento de pipeline ETL modular em Python (Pandas/PyArrow) com leitura em memória, cache Parquet inteligente e regras contábeis automatizadas (prevenção de dupla contagem, créditos tributários, devoluções e fallback de preços históricos). Entrega de Modelo Estrela (10 tabelas Parquet), painel Power BI em .pbip com 5 páginas (incluindo Curva ABC e gestão de justificativas preservadas entre execuções) e aplicativo desktop portátil em CustomTkinter com runtime Python embarcado — pronto para uso no Windows sem instalação prévia.',
        result:
          'Redução de 90% no tempo de processamento mensal de ETL (~35s), eliminação completa de macros VBA e de necessidade de instalação local, e fechamento orçamentário 100% auditado com histórico preservado de justificativas.',
        highlight: 'ETL + BI Portátil',
        metrics: [
          { value: '−90%', label: 'Tempo de ETL (~35s)', tone: 'tertiary' },
          { value: 'Zero', label: 'Macros ou Instalação', tone: 'primary' },
          { value: '100%', label: 'Fechamento Auditado', tone: 'neutral' },
        ],
        tech: ['Python', 'Parquet (Star Schema)', 'Power BI (PBIP)', 'DAX', 'CustomTkinter'],
        context: 'Indústria de Alimentos · Consultoria',
      },
      {
        id: 'portal-indicadores',
        ref: '002-BI-PORTAL-AM',
        featured: true,
        category: 'bi',
        title: 'Portal de Indicadores de Manutenção — ArcelorMittal',
        problem:
          'Dispersão e complexidade de integração de dados multi-origem industriais (SAP, MES e SGI), demandando geração manual de relatórios e dificultando decisões rápidas.',
        solution:
          'Tratamento, padronização e modelagem dimensional dos dados de SAP, MES e SGI, com desenvolvimento de dashboards gerenciais em Power BI para monitoramento de desempenho.',
        result:
          'Centralização das informações, aumento da confiabilidade dos dados, redução do tempo de geração de relatórios e maior agilidade na tomada de decisão da liderança.',
        highlight: 'SAP · MES · SGI',
        metrics: [
          { value: '3 Fontes', label: 'SAP + MES + SGI', tone: 'primary' },
          { value: 'Star', label: 'Modelo Dimensional', tone: 'tertiary' },
          { value: 'KPIs', label: 'MTBF · MTTR · Backlog', tone: 'neutral' },
        ],
        tech: ['Power BI', 'DAX', 'SAP', 'MES', 'SGI', 'Modelagem de Dados'],
        context: 'ArcelorMittal Pecém',
      },
      {
        id: 'pm-mobit',
        ref: '003-APP-PM-MOBIT',
        featured: true,
        category: 'mobile',
        title: 'PM Mobit — App Mobile para Gestão de Manutenção em Campo',
        problem:
          'Operações de campo e rotinas de manutenção de equipamentos críticos realizadas com formulários manuais em papel, gerando baixa rastreabilidade, atrasos no cumprimento de SLA e falta de visibilidade em tempo real.',
        solution:
          'Desenvolvimento de aplicação móvel corporativa em Flutter e Dart integrada ao Supabase (Auth, Database e Storage). Digitalização completa de rotinas de inspeção, checklists preventivos com captura de evidências fotográficas, abertura automática de ordens corretivas ao detectar itens não conformes, controle rigoroso de SLA e dashboards gerenciais de desempenho operacional.',
        result:
          'Substituição de 100% dos formulários em papel por fluxo digital auditável, detecção precoce de falhas com disparo imediato de corretivas e monitoramento de pontualidade e produtividade da equipe técnica em tempo real.',
        highlight: '100% Digital',
        metrics: [
          { value: '−100%', label: 'Uso de Papel', tone: 'tertiary' },
          { value: 'SLA', label: 'Controle em Tempo Real', tone: 'primary' },
          { value: 'Auto OS', label: 'Corretiva Imediata', tone: 'secondary' },
        ],
        tech: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Mobile'],
        context: 'Gestão de Manutenção em Campo',
      },
      {
        id: 'gabscan-omr',
        ref: '004-APP-GABSCAN-OMR',
        featured: false,
        category: 'mobile',
        title: 'GabScan — Corretor Inteligente de Provas OMR (100% Offline-First)',
        problem:
          'Eliminação de leitoras ópticas físicas de alto custo e horas de correção manual de provas e gabaritos no setor educacional, com necessidade de processamento instantâneo sem depender de conexão com a internet ou infraestrutura na nuvem.',
        solution:
          'Aplicativo móvel de alta performance em Flutter e Dart que transforma a câmera do celular em scanner OMR em tempo real com custo zero de nuvem. Inclui pipeline matemático em Dart puro (filtros de luminância, binarização de Otsu e âncoras fiduciais com tratamento de rasuras e marcações duplas), retificação projetiva por homografia 3x3 para matriz plana de 800×1131 px com interpolação bilinear, paralelismo com Dart Isolates, OCR On-Device com Google ML Kit sincronizado com Fuzzy Matching para identificação de alunos, e engenharia de emissão de PDFs dinâmicos em folhas A4, A5 e A6.',
        result:
          'Correção instantânea de provas com 100% de operação offline e zero custo de infraestrutura na nuvem, ausência de latência na interface através de Isolates e suíte automatizada com 86 testes (distorções, ruído, rotação) com CI/CD no GitHub Actions.',
        highlight: '100% Offline',
        metrics: [
          { value: 'R$ 0', label: 'Custo de Nuvem', tone: 'tertiary' },
          { value: '86', label: 'Testes Automatizados', tone: 'primary' },
          { value: 'On-Device', label: 'OMR + OCR ML Kit', tone: 'neutral' },
        ],
        tech: ['Flutter', 'Dart', 'Google ML Kit', 'Visão Computacional', 'TDD', 'Homografia', 'Isolates'],
        links: [{ label: 'Site Oficial', url: 'https://gabscan.com.br' }],
        context: 'gabscan.com.br · EdTech & Mobile OMR',
      },
      {
        id: 'disponibilidade',
        ref: '005-PY-DISPONIBILIDADE',
        featured: true,
        category: 'python',
        title: 'App para Cálculo de Disponibilidade de Equipamentos — ArcelorMittal',
        problem:
          'Extração e tratamento manual recorrente de dados operacionais do sistema MES para cálculo da disponibilidade dos equipamentos industriais.',
        solution:
          'Pipeline automatizado para extração e tratamento dos dados do sistema MES, com desenvolvimento de interface operacional em Python e geração de relatórios com visualização em tela e exportação para Excel.',
        result:
          'Redução de aproximadamente 10 horas/mês em atividades operacionais repetitivas, padronizando métricas de disponibilidade com precisão.',
        highlight: '−10 h/mês',
        metrics: [
          { value: '−10h', label: 'Poupadas por Mês', tone: 'tertiary' },
          { value: 'MES', label: 'Extração Automática', tone: 'primary' },
          { value: 'Excel', label: 'Exportação Pronta', tone: 'neutral' },
        ],
        tech: ['Python', 'Pandas', 'MES', 'Excel'],
        context: 'ArcelorMittal Pecém',
      },
      {
        id: 'inconsistencias-contabeis',
        ref: '006-PY-AUDITORIA-CONTABIL',
        featured: true,
        category: 'python',
        title: 'Automação em Python para Inconsistências Contábeis — ArcelorMittal',
        problem:
          'Processo manual e vulnerável a erros na integração e conferência de múltiplas planilhas Excel para validação contábil entre custos fixos e variáveis.',
        solution:
          'Automação em Python integrando dados de múltiplas planilhas Excel, com tratamento, padronização, transformação e implementação de regras de validação para identificar classificações incorretas e emitir relatórios automáticos.',
        result:
          'Redução de aproximadamente 4 horas mensais em atividades operacionais, aumento da confiabilidade dos dados contábeis e maior agilidade e precisão nas análises gerenciais.',
        highlight: '−4 h/mês',
        metrics: [
          { value: '−4h', label: 'Poupadas por Mês', tone: 'tertiary' },
          { value: 'Audit', label: 'Regras de Validação', tone: 'primary' },
          { value: 'Custos', label: 'Fixos vs. Variáveis', tone: 'secondary' },
        ],
        tech: ['Python', 'Pandas', 'Excel', 'Regras de Validação', 'Auditoria'],
        context: 'ArcelorMittal Pecém',
      },
      {
        id: 'inconsistencias-requisicoes',
        ref: '007-PY-REQUISICOES-COMPRA',
        featured: true,
        category: 'python',
        title: 'Automação em Python para Inconsistências em Requisições de Compra — ArcelorMittal',
        problem:
          'Erros de classificação e divergências de centros de custo em requisições de compras identificados tardiamente, gerando retrabalho e inconsistências orçamentárias.',
        solution:
          'Desenvolvimento de automação em Python para integração e validação de dados de múltiplas fontes com correção proativa de desvios, além de estruturação de dashboard de monitoramento em tempo real no Power BI.',
        result:
          'Redução de aproximadamente 4 horas mensais de trabalho operacional e mitigação de erros contábeis, garantindo conformidade nos processos de compra e precisão gerencial.',
        highlight: '−4 h/mês',
        metrics: [
          { value: '−4h', label: 'Poupadas por Mês', tone: 'tertiary' },
          { value: 'Proativo', label: 'Detecção de Desvios', tone: 'primary' },
          { value: 'Power BI', label: 'Painel de Conformidade', tone: 'neutral' },
        ],
        tech: ['Python', 'Power BI', 'Pandas', 'Centros de Custo', 'Validação'],
        context: 'ArcelorMittal Pecém',
      },
    ],

    experience: [
      {
        period: 'Maio/2026 – Atual',
        company: 'Avine (Consultor PJ)',
        role: 'Consultor em Dados',
        achievements: [
          'Análise de dados para identificação de padrões, tendências e oportunidades de melhoria em processos de negócio.',
          'Desenvolvimento de dashboards e relatórios gerenciais em Power BI para acompanhamento de indicadores de desempenho (KPIs).',
          'Coleta, tratamento, limpeza, transformação e consolidação de dados provenientes de diferentes fontes.',
          'Modelagem de indicadores e métricas para suporte à tomada de decisão baseada em dados.',
          'Desenvolvimento de aplicações utilizando Power Apps para coleta, validação e gestão de informações.',
          'Automatização de processos e elaboração de soluções para aumentar a eficiência operacional e reduzir atividades manuais.',
          'Criação de consultas, análises e relatórios utilizando SQL, Excel e Python.',
          'Capacitação de equipes por meio de treinamentos e consultorias em análise de dados, Power BI, Excel e ferramentas Microsoft Power Platform.',
        ],
      },
      {
        period: 'Agosto/2026 – Atual',
        company: 'SENAI',
        role: 'Instrutor',
        achievements: [
          'Condução de treinamentos técnicos focados em Data Analytics, Engenharia de Produção e processos de Manutenção Industrial.',
          'Execução de atividades práticas com Power BI, Excel, SQL e Python para tratamento e visualização de dados operacionais.',
          'Criação de dashboards e indicadores de desempenho (KPIs) para suporte estratégico e monitoramento de resultados.',
          'Desenvolvimento de soluções com Power Apps e automações para otimização da coleta e gestão de informações industriais.',
          'Produção de materiais didáticos e estudos de caso aplicados à melhoria de processos de produção e manutenção.',
          'Capacitação profissional no uso de tecnologias e ferramentas de engenharia para análise e solução de problemas baseada em dados.',
        ],
      },
      {
        period: 'Agosto/2022 – Abril/2026',
        company: 'ArcelorMittal Pecém',
        role: 'Analista de Confiabilidade Mecânica',
        achievements: [
          'Coautoria e execução de projeto Seis Sigma (DMAIC) na Sinterização publicado na ABM Week 2025: redução de 72% das paradas emergenciais e elevação de 1,80 para 2,78 sigma.',
          'Análise de dados de manutenção para identificação de padrões de falha e oportunidades de melhoria.',
          'Desenvolvimento de dashboards em Power BI para acompanhamento de indicadores (MTBF, MTTR, backlog, disponibilidade).',
          'Aplicação de análise de causa raiz baseada em dados históricos de falhas.',
          'Estruturação e monitoramento de KPIs para suporte à tomada de decisão.',
          'Priorização de ordens de serviço com base em criticidade e análise de dados.',
          'Criação de soluções digitais com Power Apps para coleta e tratamento de dados operacionais.',
          'Apoio na definição de estratégias de manutenção baseadas em dados.',
        ],
      },
      {
        period: 'Janeiro/2021 – Agosto/2022',
        company: 'CSP (Companhia Siderúrgica do Pecém)',
        role: 'Programador de Manutenção',
        achievements: [
          'Análise de dados de ordens de manutenção para otimização da programação.',
          'Monitoramento de indicadores e geração de insights para melhoria do planejamento.',
          'Priorização de atividades com base em criticidade e dados históricos.',
          'Identificação de desvios e oportunidades de melhoria no processo através de análise de dados.',
        ],
      },
      {
        period: 'Outubro/2015 – Janeiro/2021',
        company: 'CSP (Companhia Siderúrgica do Pecém)',
        role: 'Técnico de Inspeção/Planejamento Mecânico',
        achievements: [
          'Coleta e análise de dados de inspeção para suporte à manutenção preventiva e preditiva.',
          'Identificação de padrões de falha em equipamentos industriais.',
          'Apoio à tomada de decisão com base em dados de condition dos ativos.',
          'Utilização de dados para priorização de intervenções de manutenção.',
        ],
      },
      {
        period: 'Junho/2012 – Setembro/2015',
        company: 'SENAI',
        role: 'Instrutor de Metalurgia/Mecânica',
        achievements: [
          'Desenvolvimento de materiais técnicos e didáticos voltados à formação profissional na área de metalurgia e mecânica.',
          'Estruturação e organização de conteúdos técnicos.',
          'Planejamento e ministração de treinamentos e palestras para turmas técnicas.',
          'Acompanhamento do aprendizado dos alunos e suporte no desenvolvimento de competências técnicas.',
        ],
      },
    ],

    skills: [
      {
        group: 'BI / Visualização',
        icon: 'chart',
        items: [
          'Power BI (DAX)',
          'Modelagem Dimensional (Star Schema, Normalização)',
          'Power Query',
          'Excel Avançado',
        ],
      },
      {
        group: 'Programação / Automação',
        icon: 'code',
        items: [
          'Python (Pandas, scripts)',
          'Flutter & Dart (Mobile)',
          'Supabase (BaaS & PostgreSQL)',
          'Power Apps',
          'Power Automate',
          'Google Apps Script',
        ],
      },
      {
        group: 'Banco de Dados / Modelagem',
        icon: 'database',
        items: [
          'SQL (consultas complexas, otimização)',
          'Modelagem (Star Schema, Normalização)',
          'PostgreSQL',
          'MySQL',
        ],
      },
      {
        group: 'ETL / Fontes de Dados & Sistemas',
        icon: 'factory',
        items: [
          'Power Query',
          'Pentaho Data Integration (PDI)',
          'SAP',
          'MES',
          'SGI',
          'Excel',
        ],
      },
      {
        group: 'Confiabilidade & Métodos Industriais',
        icon: 'gear',
        items: [
          'Seis Sigma (DMAIC, Minitab, ANOVA)',
          'RCM (Reliability-Centered Maintenance) & FMEA',
          'Confiabilidade Mecânica (MTBF, MTTR, disponibilidade)',
          'Análise de Causa Raiz (RCA)',
          'MASP (Metodologia de Análise e Solução de Problemas)',
          'Gestão de Paradas & Backlog',
        ],
      },
    ],

    education: [
      {
        title: 'Engenharia de Produção',
        detail: 'Cursando 8º Semestre · Estácio',
        type: 'Graduação',
      },
      {
        title: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
        detail: 'Graduado (2022) · Estácio',
        type: 'Graduação',
      },
      {
        title: 'Formação em Data Analytics',
        detail: 'Digital College',
        type: 'Formação',
      },
      {
        title: 'Certificação de Analista de Dados',
        detail: 'Google · Coursera',
        type: 'Certificação',
      },
      {
        title: 'Business Intelligence',
        detail: 'FIAP · 40 horas',
        type: 'Formação',
      },
      {
        title: 'Power BI para Análise de Dados',
        detail: 'Data Science Academy · 72 horas',
        type: 'Formação',
      },
      {
        title: 'Gestão de Projetos',
        detail: 'Veduca / USP (2021) · 45 horas',
        type: 'Formação',
      },
      {
        title: 'Metodologia MASP',
        detail: 'Grupo Voitto',
        type: 'Formação',
      },
    ],

    youtubeVideos: [
      {
        id: '5IF6ByNH_hQ',
        ref: 'VID-001-PBI-FROTA',
        badge: 'POWER BI • AULA 01',
        title: 'Power BI do Zero: Dashboard de Manutenção de Frota',
        category: 'Power BI',
        description:
          'Construção passo a passo de um dashboard gerencial de manutenção de frotas e ordens de serviço no Power BI, calculando taxa de manutenção preventiva, volume de OS por mês e análise por árvore de decomposição.',
        thumbnail: 'assets/img/videos/power-bi-do-zero-aula-1.png',
        fallbackThumbnail: 'https://img.youtube.com/vi/5IF6ByNH_hQ/hqdefault.jpg',
        url: 'https://www.youtube.com/watch?v=5IF6ByNH_hQ&list=PLdDl00ELa1blnoiUxODvPpyfP0cHirX0L',
        playlistUrl: 'https://www.youtube.com/playlist?list=PLdDl00ELa1blnoiUxODvPpyfP0cHirX0L',
        topics: ['Modelagem Relacional', 'KPI Preventivas (28.19%)', 'Árvore de Decomposição', 'Power BI Service'],
      },
      {
        id: 'HExTWVTRovg',
        ref: 'VID-002-POWERAPPS-ESTOQUE',
        badge: 'POWER APPS • AULA 01',
        title: 'Power Apps: App de Gestão e Controle de Estoque',
        category: 'Power Apps',
        description:
          'Desenvolvimento prático de um aplicativo corporativo em Power Apps para controle de estoque em tempo real, abrangendo telas interativas, cadastros e movimentações operacionais no chão de fábrica.',
        thumbnail: 'https://img.youtube.com/vi/HExTWVTRovg/maxresdefault.jpg',
        fallbackThumbnail: 'https://img.youtube.com/vi/HExTWVTRovg/hqdefault.jpg',
        url: 'https://www.youtube.com/watch?v=HExTWVTRovg&t=7s',
        playlistUrl: null,
        topics: ['Telas & Formulários', 'Navegação Dinâmica', 'Entradas & Saídas', 'Chão de Fábrica'],
      },
    ],

    tools: [
      {
        title: 'Canal Portal dos Dados (YouTube)',
        description: 'Canal dedicado à disseminação de conhecimento sobre dados industriais, gestão da manutenção e tomada de decisão baseada em dados.',
        url: 'https://www.youtube.com/@Portal_dos_Dados',
        icon: 'video',
      },
    ],

    // Depoimentos reais de clientes/gestores.
    // Enquanto o array estiver vazio, a seção de depoimentos permanece oculta automaticamente.
    // Formato: { quote: '...', author: 'Nome', role: 'Cargo', company: 'Empresa', avatar: 'assets/img/...' }
    testimonials: [],
  },
};

if (typeof window !== 'undefined') {
  window.PORTFOLIO = PORTFOLIO;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PORTFOLIO;
}
