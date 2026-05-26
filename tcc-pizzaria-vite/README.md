# 🍕 TCC Planner — Pizzaria App

> Pipeline de desenvolvimento em Sprints para TCC do Ensino Médio Técnico de Informática

## 🚀 Demo

**Deploy:** [https://tcc-pizzaria.vercel.app](https://tcc-pizzaria.vercel.app)

## 📋 Sobre o Projeto

Site em **ReactJS + Vite** que apresenta o plano de desenvolvimento do TCC de Informática para criação de um sistema completo de pedidos de pizzaria, com:

- 🗓 **8 Sprints** de desenvolvimento detalhados
- ✅ **Checklist interativo** para acompanhar progresso das tarefas
- 🛠 **Stack tecnológica** explicada (React, Expo, Spring Boot, SQL Server)
- 👥 **Distribuição de papéis** da equipe
- 🤖 **Prompt de IA estruturado** com 3 filtros (Claude → ChatGPT → Codex)

## 🛠 Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Site TCC Planner | React 18 + Vite 5 |
| Estilos | CSS puro (sem framework) |
| Deploy | Vercel |
| Fontes | Google Fonts (Syne + DM Sans) |

## 📦 Como rodar localmente

```bash
# Clonar o repositório
git clone https://github.com/seu-usuario/tcc-pizzaria.git
cd tcc-pizzaria

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 🚢 Deploy no Vercel

1. Faça push para o GitHub
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. Configure:
   - **Framework:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Clique em **Deploy**

## 📁 Estrutura do Projeto

```
tcc-pizzaria/
├── src/
│   ├── data/
│   │   └── sprints.js      # Dados dos sprints e stack
│   ├── App.jsx             # Componente principal
│   ├── App.css             # Estilos do app
│   ├── main.jsx            # Entry point
│   └── index.css           # Estilos globais
├── index.html
├── vite.config.js
├── vercel.json             # Configuração de routing SPA
└── package.json
```

## 🤖 Técnicas de IA utilizadas no Prompt

1. **Role Prompting** — Define o papel do assistente
2. **Context Injection** — Fornece contexto detalhado do curso
3. **Constraint Specification** — Restrições claras (celular, horas, custo)
4. **Output Format Control** — Estrutura esperada do resultado
5. **Chain-of-Thought** — Pipeline em etapas progressivas
6. **Iterative Refinement** — 3 filtros de melhoria (Claude → ChatGPT → Codex)

## 📚 Stack do TCC (Pizzaria App)

O TCC desenvolvido pelos alunos usará:

- **Frontend:** React + Vite → Deploy no **Vercel**
- **Mobile:** React Native + Expo → APK pelo **EAS Build**
- **API:** Spring Boot Java → Deploy no **Railway**
- **Banco:** SQL Server → **Railway DB** ou **Azure Free Tier**

---

*Desenvolvido como material de apoio para o TCC de Informática — Ensino Médio Técnico*
