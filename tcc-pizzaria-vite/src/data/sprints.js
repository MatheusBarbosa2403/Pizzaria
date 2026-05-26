export const sprints = [
  {
    id: 1,
    title: "Sprint 1 — Kickoff & Planejamento",
    weeks: "Semanas 1–2",
    color: "#ff4d1c",
    icon: "🚀",
    tech: ["Figma", "GitHub", "Notion"],
    goal: "Definir escopo, montar equipe e estruturar o projeto",
    tasks: [
      { id: "1a", role: "Todos", text: "Definir papéis: Tech Lead, Frontend Dev, Mobile Dev, Backend Dev, DBA", done: false },
      { id: "1b", role: "Tech Lead", text: "Criar repositório GitHub com estrutura monorepo (frontend/, mobile/, backend/, docs/)", done: false },
      { id: "1c", role: "Design", text: "Criar wireframes da Pizzaria no Figma: tela home, cardápio, pedido, carrinho, admin", done: false },
      { id: "1d", role: "Todos", text: "Definir identidade visual: logo pizza, cores quentes (#FF4D1C, #1A1A1A), tipografia", done: false },
      { id: "1e", role: "DBA", text: "Modelar banco de dados: tabelas Clientes, Pizzas, Pedidos, ItensPedido, Entregadores", done: false },
      { id: "1f", role: "Backend", text: "Setup Spring Boot com Spring Initializr: Web, JPA, SQL Server, Lombok, Validation", done: false },
    ],
    deliverable: "Repositório GitHub público + Wireframes aprovados + Modelo ER do banco",
    hours: "~6h/aula"
  },
  {
    id: 2,
    title: "Sprint 2 — Backend: API Base",
    weeks: "Semanas 3–4",
    color: "#f5c842",
    icon: "⚙️",
    tech: ["Spring Boot", "SQL Server", "Postman"],
    goal: "Criar a API REST com endpoints de Pizzas e Categorias",
    tasks: [
      { id: "2a", role: "DBA", text: "Criar banco SQL Server localmente e script de criação das tabelas com seed data", done: false },
      { id: "2b", role: "Backend", text: "Criar entidades JPA: Pizza, Categoria, Cliente, Pedido, ItemPedido", done: false },
      { id: "2c", role: "Backend", text: "Criar repositories (Spring Data JPA) e services para Pizzas e Categorias", done: false },
      { id: "2d", role: "Backend", text: "Implementar controllers REST: GET /pizzas, GET /pizzas/{id}, GET /categorias", done: false },
      { id: "2e", role: "Backend", text: "Configurar CORS para permitir acesso do frontend e mobile", done: false },
      { id: "2f", role: "Backend", text: "Testar todos os endpoints no Postman e documentar collection", done: false },
    ],
    deliverable: "API rodando local com endpoints testados + Collection Postman no repositório",
    hours: "~10h/aula"
  },
  {
    id: 3,
    title: "Sprint 3 — Frontend: Cardápio & Home",
    weeks: "Semanas 5–6",
    color: "#3ddc84",
    icon: "💻",
    tech: ["React", "Vite", "CSS Modules"],
    goal: "Criar o site da pizzaria com listagem do cardápio consumindo a API",
    tasks: [
      { id: "3a", role: "Frontend", text: "Setup Vite + React: npm create vite@latest pizzaria-web -- --template react", done: false },
      { id: "3b", role: "Frontend", text: "Criar componentes: Navbar, HeroBanner, CardPizza, GridCardapio, Footer", done: false },
      { id: "3c", role: "Frontend", text: "Implementar página Home com destaque do dia e promoções", done: false },
      { id: "3d", role: "Frontend", text: "Integrar GET /pizzas da API e renderizar o cardápio dinamicamente", done: false },
      { id: "3e", role: "Frontend", text: "Criar filtro por categoria (Tradicionais, Especiais, Doces) com estado React", done: false },
      { id: "3f", role: "Frontend", text: "Implementar design responsivo com CSS Grid/Flexbox para celular e desktop", done: false },
    ],
    deliverable: "Site deployado no Vercel consumindo a API real",
    hours: "~10h/aula"
  },
  {
    id: 4,
    title: "Sprint 4 — Mobile: App do Cliente",
    weeks: "Semanas 7–8",
    color: "#4dabf7",
    icon: "📱",
    tech: ["React Native", "Expo", "AsyncStorage"],
    goal: "Criar o app mobile para clientes fazerem pedidos",
    tasks: [
      { id: "4a", role: "Mobile", text: "Setup Expo: npx create-expo-app pizzaria-mobile e configurar navegação (React Navigation)", done: false },
      { id: "4b", role: "Mobile", text: "Criar telas: Home, Cardápio, DetalhesPizza, Carrinho, Confirmação", done: false },
      { id: "4c", role: "Mobile", text: "Consumir API de pizzas e implementar busca/filtro no app", done: false },
      { id: "4d", role: "Mobile", text: "Implementar carrinho de compras com Context API + AsyncStorage para persistência", done: false },
      { id: "4e", role: "Mobile", text: "Criar tela de checkout: endereço de entrega, forma de pagamento (PIX/Cartão/Dinheiro)", done: false },
      { id: "4f", role: "Mobile", text: "Testar no Expo Go (celular físico) e corrigir bugs de layout em diferentes telas", done: false },
    ],
    deliverable: "APK de demonstração gerado com Expo + App funcional no Expo Go",
    hours: "~10h/aula"
  },
  {
    id: 5,
    title: "Sprint 5 — Backend: Pedidos & Auth",
    weeks: "Semanas 9–10",
    color: "#b57bee",
    icon: "🔐",
    tech: ["Spring Security", "JWT", "Spring Boot"],
    goal: "Implementar autenticação JWT e CRUD completo de pedidos",
    tasks: [
      { id: "5a", role: "Backend", text: "Implementar Spring Security + JWT: endpoint POST /auth/login retorna token", done: false },
      { id: "5b", role: "Backend", text: "Criar endpoints de Pedidos: POST /pedidos, GET /pedidos/{id}, PATCH /pedidos/{id}/status", done: false },
      { id: "5c", role: "Backend", text: "Implementar endpoint POST /clientes para cadastro com validação (Bean Validation)", done: false },
      { id: "5d", role: "Backend", text: "Criar endpoint admin GET /pedidos?status=PENDENTE com filtros", done: false },
      { id: "5e", role: "Frontend", text: "Integrar autenticação no site: tela de login, armazenar JWT no localStorage", done: false },
      { id: "5f", role: "Mobile", text: "Integrar autenticação no app: tela de login/cadastro + enviar pedido real para API", done: false },
    ],
    deliverable: "Fluxo completo: cliente cadastra → loga → faz pedido → API salva no banco",
    hours: "~12h/aula"
  },
  {
    id: 6,
    title: "Sprint 6 — Painel Admin & Relatórios",
    weeks: "Semanas 11–12",
    color: "#ff8c42",
    icon: "📊",
    tech: ["React", "Chart.js", "Spring Boot"],
    goal: "Dashboard administrativo para gerenciar pedidos e visualizar relatórios",
    tasks: [
      { id: "6a", role: "Frontend", text: "Criar rota protegida /admin no React com verificação de perfil JWT", done: false },
      { id: "6b", role: "Frontend", text: "Implementar dashboard: cards de resumo (pedidos hoje, faturamento, pizzas mais vendidas)", done: false },
      { id: "6c", role: "Frontend", text: "Integrar gráficos com Recharts: pedidos por hora, faturamento por semana", done: false },
      { id: "6d", role: "Frontend", text: "Criar tela de gerenciamento de pedidos: listar, atualizar status, cancelar", done: false },
      { id: "6e", role: "Backend", text: "Criar endpoints de relatório: GET /relatorios/vendas?periodo=semana", done: false },
      { id: "6f", role: "Todos", text: "Integração final: testar fluxo completo cliente→pedido→admin→status→entrega", done: false },
    ],
    deliverable: "Painel admin funcional com dados reais do banco de dados",
    hours: "~12h/aula"
  },
  {
    id: 7,
    title: "Sprint 7 — Testes, Deploy & Documentação",
    weeks: "Semanas 13–14",
    color: "#3ddc84",
    icon: "🚢",
    tech: ["Vercel", "Railway", "GitHub Actions"],
    goal: "Deploy de todos os serviços e documentação completa para apresentação",
    tasks: [
      { id: "7a", role: "Backend", text: "Deploy da API no Railway ou Render: configurar variáveis de ambiente para produção", done: false },
      { id: "7b", role: "DBA", text: "Provisionar SQL Server na nuvem (Railway DB ou Azure Free Tier) e migrar dados", done: false },
      { id: "7c", role: "Frontend", text: "Deploy do site no Vercel: vercel deploy --prod e configurar variável VITE_API_URL", done: false },
      { id: "7d", role: "Mobile", text: "Gerar APK de produção com EAS Build: eas build --platform android --profile preview", done: false },
      { id: "7e", role: "Todos", text: "Escrever README.md completo: arquitetura, como rodar localmente, prints de tela", done: false },
      { id: "7f", role: "Todos", text: "Preparar slides da apresentação: problema, solução, demonstração ao vivo, aprendizados", done: false },
    ],
    deliverable: "Todos os serviços no ar + README + Slides de apresentação",
    hours: "~8h/aula"
  },
  {
    id: 8,
    title: "Sprint 8 — Apresentação Final TCC",
    weeks: "Semana 15 (Outubro)",
    color: "#ff4d1c",
    icon: "🏆",
    tech: ["Demo ao vivo", "Slides", "APK"],
    goal: "Apresentar o produto final para a banca avaliadora",
    tasks: [
      { id: "8a", role: "Todos", text: "Ensaio geral da apresentação: cada membro apresenta sua parte (10 min total)", done: false },
      { id: "8b", role: "Tech Lead", text: "Preparar ambiente de demo: laptop com API rodando, celular com app instalado", done: false },
      { id: "8c", role: "Todos", text: "Demonstração ao vivo: cliente faz pedido no app → aparece no painel admin em tempo real", done: false },
      { id: "8d", role: "Todos", text: "Sessão de perguntas: justificar escolhas técnicas (por que React? Spring Boot? SQL Server?)", done: false },
      { id: "8e", role: "Todos", text: "Entregar link GitHub público com todo código-fonte para a banca", done: false },
    ],
    deliverable: "🎓 TCC entregue e aprovado!",
    hours: "Apresentação 15–20min"
  }
];

export const techStack = [
  { name: "React + Vite", desc: "Site da Pizzaria", color: "#61dafb", emoji: "⚛️" },
  { name: "React Native Expo", desc: "App do Cliente", color: "#4dabf7", emoji: "📱" },
  { name: "Spring Boot Java", desc: "API REST", color: "#6db33f", emoji: "☕" },
  { name: "SQL Server", desc: "Banco de Dados", color: "#cc2927", emoji: "🗄️" },
];

export const team = [
  { role: "Tech Lead", desc: "Coordena sprints, revisa PRs, mantém o repositório", emoji: "👑" },
  { role: "Frontend Dev", desc: "React + Vite, deploy Vercel, CSS responsivo", emoji: "💻" },
  { role: "Mobile Dev", desc: "React Native Expo, APK, Expo Go", emoji: "📱" },
  { role: "Backend Dev", desc: "Spring Boot, endpoints REST, segurança JWT", emoji: "⚙️" },
  { role: "DBA", desc: "SQL Server, modelagem ER, queries otimizadas", emoji: "🗄️" },
];
