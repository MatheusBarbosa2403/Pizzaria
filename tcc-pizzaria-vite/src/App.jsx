import { useState } from 'react'
import { sprints, techStack, team } from './data/sprints'
import './App.css'

function ProgressBar({ value, color }) {
  return (
    <div style={{ background: 'var(--border)', borderRadius: 99, height: 6, overflow: 'hidden' }}>
      <div style={{
        width: `${value}%`, height: '100%',
        background: color, borderRadius: 99,
        transition: 'width 0.8s ease'
      }} />
    </div>
  )
}

function SprintCard({ sprint, isActive, onClick }) {
  const [tasks, setTasks] = useState(sprint.tasks)
  const done = tasks.filter(t => t.done).length
  const pct = Math.round((done / tasks.length) * 100)

  const toggle = (id, e) => {
    e.stopPropagation()
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  return (
    <div
      className={`sprint-card ${isActive ? 'active' : ''}`}
      onClick={onClick}
      style={{ '--card-color': sprint.color }}
    >
      <div className="sprint-card-header">
        <span className="sprint-icon">{sprint.icon}</span>
        <div className="sprint-meta">
          <div className="sprint-weeks">{sprint.weeks}</div>
          <h3 className="sprint-title">{sprint.title}</h3>
        </div>
        <div className="sprint-progress-circle" style={{ color: sprint.color }}>
          <svg viewBox="0 0 36 36" width="52" height="52">
            <circle cx="18" cy="18" r="15" fill="none" stroke="var(--border)" strokeWidth="3" />
            <circle
              cx="18" cy="18" r="15" fill="none"
              stroke={sprint.color} strokeWidth="3"
              strokeDasharray={`${pct * 0.942} 94.2`}
              strokeLinecap="round"
              transform="rotate(-90 18 18)"
              style={{ transition: 'stroke-dasharray 0.8s ease' }}
            />
            <text x="18" y="22" textAnchor="middle" fill={sprint.color}
              fontSize="9" fontFamily="Syne" fontWeight="700">{pct}%</text>
          </svg>
        </div>
      </div>

      <p className="sprint-goal">{sprint.goal}</p>

      <div className="sprint-techs">
        {sprint.tech.map(t => (
          <span key={t} className="tech-badge">{t}</span>
        ))}
      </div>

      {isActive && (
        <div className="sprint-tasks" onClick={e => e.stopPropagation()}>
          <div className="tasks-header">
            <span>Tarefas</span>
            <span style={{ color: 'var(--text2)', fontSize: 13 }}>{done}/{tasks.length} concluídas</span>
          </div>
          <ProgressBar value={pct} color={sprint.color} />
          <ul className="task-list">
            {tasks.map(task => (
              <li key={task.id} className={`task-item ${task.done ? 'done' : ''}`} onClick={() => toggle(task.id, { stopPropagation: () => {} })}>
                <button
                  className="task-check"
                  style={{ borderColor: task.done ? sprint.color : 'var(--border)', background: task.done ? sprint.color : 'transparent' }}
                  onClick={(e) => toggle(task.id, e)}
                >
                  {task.done && <svg width="10" height="8" viewBox="0 0 10 8"><path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                </button>
                <div>
                  <span className="task-role">{task.role}</span>
                  <span className="task-text">{task.text}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="sprint-deliverable">
            <span className="deliverable-label">📦 Entregável</span>
            <p>{sprint.deliverable}</p>
          </div>
          <div className="sprint-hours">
            <span>⏱ Estimativa:</span>
            <strong style={{ color: sprint.color }}>{sprint.hours}</strong>
          </div>
        </div>
      )}
    </div>
  )
}

function Section({ title, children, id }) {
  return (
    <section id={id} className="section">
      <h2 className="section-title">{title}</h2>
      {children}
    </section>
  )
}

export default function App() {
  const [activeSprintId, setActiveSprintId] = useState(1)
  const [activeTab, setActiveTab] = useState('sprints')

  const totalTasks = sprints.reduce((a, s) => a + s.tasks.length, 0)

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">🍕</span>
            <div>
              <div className="logo-title">TCC Planner</div>
              <div className="logo-sub">Pizzaria App — Ensino Médio Técnico</div>
            </div>
          </div>
          <nav className="nav">
            {['sprints', 'stack', 'equipe', 'prompt'].map(tab => (
              <button
                key={tab}
                className={`nav-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {{ sprints: '🗓 Sprints', stack: '🛠 Stack', equipe: '👥 Equipe', prompt: '🤖 Prompt IA' }[tab]}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="main">
        {/* Hero */}
        <div className="hero">
          <div className="hero-badge">Trabalho de Conclusão de Curso</div>
          <h1 className="hero-title">
            Sistema de Pedidos<br />
            <span className="hero-accent">Pizzaria Online</span>
          </h1>
          <p className="hero-desc">
            Pipeline completa de desenvolvimento em <strong>8 Sprints</strong> para construir
            um sistema fullstack de pizzaria — do cardápio ao painel admin.
          </p>
          <div className="hero-stats">
            <div className="stat"><strong>{sprints.length}</strong><span>Sprints</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>{totalTasks}</strong><span>Tarefas</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>15</strong><span>Semanas</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>4</strong><span>Tecnologias</span></div>
          </div>
        </div>

        {/* Sprints Tab */}
        {activeTab === 'sprints' && (
          <Section title="Pipeline de Desenvolvimento" id="sprints">
            <p className="section-desc">
              Clique em um sprint para expandir as tarefas e marcar o progresso da equipe.
            </p>
            <div className="timeline">
              {sprints.map((sprint, i) => (
                <div key={sprint.id} className="timeline-item">
                  <div className="timeline-line" style={{ background: sprint.color }} />
                  <div className="timeline-dot" style={{ background: sprint.color }}>
                    <span>{sprint.id}</span>
                  </div>
                  <div className="timeline-content" style={{ animationDelay: `${i * 0.07}s` }}>
                    <SprintCard
                      sprint={sprint}
                      isActive={activeSprintId === sprint.id}
                      onClick={() => setActiveSprintId(activeSprintId === sprint.id ? null : sprint.id)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Stack Tab */}
        {activeTab === 'stack' && (
          <Section title="Stack Tecnológica" id="stack">
            <p className="section-desc">Tecnologias utilizadas em cada camada do sistema.</p>
            <div className="stack-grid">
              {techStack.map(tech => (
                <div key={tech.name} className="stack-card" style={{ '--c': tech.color }}>
                  <div className="stack-emoji">{tech.emoji}</div>
                  <h3>{tech.name}</h3>
                  <p>{tech.desc}</p>
                </div>
              ))}
            </div>
            <div className="arch-box">
              <h3 className="arch-title">Arquitetura do Sistema</h3>
              <div className="arch-diagram">
                <div className="arch-node client">
                  <div className="arch-icon">💻</div>
                  <div>Site React</div>
                  <div className="arch-note">Vercel</div>
                </div>
                <div className="arch-arrow">→ REST →</div>
                <div className="arch-node api">
                  <div className="arch-icon">⚙️</div>
                  <div>Spring Boot API</div>
                  <div className="arch-note">Railway</div>
                </div>
                <div className="arch-arrow">→ JDBC →</div>
                <div className="arch-node db">
                  <div className="arch-icon">🗄️</div>
                  <div>SQL Server</div>
                  <div className="arch-note">Cloud DB</div>
                </div>
              </div>
              <div className="arch-diagram" style={{ marginTop: 16 }}>
                <div className="arch-node client" style={{ '--nc': '#4dabf7' }}>
                  <div className="arch-icon">📱</div>
                  <div>App Expo</div>
                  <div className="arch-note">Android APK</div>
                </div>
                <div className="arch-arrow">→ REST →</div>
                <div className="arch-node api" style={{ opacity: 0.5 }}>
                  <div className="arch-icon">⚙️</div>
                  <div>Mesma API</div>
                  <div className="arch-note">Compartilhada</div>
                </div>
              </div>
            </div>
          </Section>
        )}

        {/* Equipe Tab */}
        {activeTab === 'equipe' && (
          <Section title="Papéis da Equipe" id="equipe">
            <p className="section-desc">Cada membro assume um papel principal, mas pode colaborar com outros.</p>
            <div className="team-grid">
              {team.map(member => (
                <div key={member.role} className="team-card">
                  <div className="team-emoji">{member.emoji}</div>
                  <h3>{member.role}</h3>
                  <p>{member.desc}</p>
                </div>
              ))}
            </div>
            <div className="tip-box">
              <span className="tip-icon">📱</span>
              <div>
                <strong>Dica para alunos com apenas celular:</strong>
                <p>Use Expo Snack (snack.expo.dev) para React Native, CodeSandbox para React, e Gitpod ou GitHub Codespaces para Spring Boot — tudo pelo navegador do celular!</p>
              </div>
            </div>
          </Section>
        )}

        {/* Prompt Tab */}
        {activeTab === 'prompt' && (
          <Section title="Prompt de IA para o Projeto" id="prompt">
            <p className="section-desc">Prompt refinado com técnicas de IA para geração do projeto completo.</p>

            <div className="prompt-stages">
              <div className="stage-badge stage-1">Filtro 1 — Claude/Gemini</div>
              <div className="prompt-box">
                <div className="prompt-label">CONTEXTO</div>
                <p>Você é um arquiteto de software especialista em projetos educacionais para ensino técnico. Estou desenvolvendo um TCC de Informática no 3º ano do ensino médio técnico. O curso cobre: React + Vite (frontend), React Native Expo (mobile), Spring Boot Java (API REST) e SQL Server (banco de dados). O projeto é um sistema de pedidos para uma pizzaria que vende localmente e faz entregas. Cada grupo tem ~13 horas/aula por semana (aulas de 45min). Muitos alunos só têm celular para desenvolver.</p>
                <div className="prompt-label" style={{ marginTop: 16 }}>TAREFA</div>
                <p>Crie uma pipeline de desenvolvimento em Sprints de 2 semanas cada, cobrindo todas as 4 tecnologias do curso, com tarefas distribuídas por papel (Tech Lead, Frontend, Mobile, Backend, DBA), indicando entregáveis concretos por sprint e estimativa de horas. O resultado final deve ser apresentável em outubro com demonstração ao vivo.</p>
                <div className="prompt-label" style={{ marginTop: 16 }}>RESTRIÇÕES</div>
                <p>• Muitos alunos desenvolvem apenas no celular<br />• Máximo 13h/aula por semana disponíveis<br />• Ferramentas gratuitas ou freemium apenas<br />• Deploy gratuito: Vercel (frontend), Railway/Render (API)<br />• Código em português (variáveis e comentários)</p>
                <div className="prompt-label" style={{ marginTop: 16 }}>RESULTADO ESPERADO</div>
                <p>Lista de Sprints com: objetivo, tarefas por papel, tecnologias usadas, entregável mensurável, e estimativa de horas. Use linguagem clara para estudantes do ensino médio.</p>
              </div>

              <div className="stage-badge stage-2">Filtro 2 — ChatGPT (obrigatório)</div>
              <div className="prompt-box">
                <div className="prompt-label">REFINAMENTO NO CHATGPT</div>
                <p>Cole o resultado do Filtro 1 no ChatGPT e adicione:</p>
                <br />
                <p><em>"Refine o plano acima adicionando: (1) critérios de aceitação para cada entregável, (2) sugestões de commit messages padrão para cada sprint, (3) checklist de review de código entre pares para cada PR. Mantenha a linguagem acessível para alunos do 3º ano do ensino médio técnico."</em></p>
              </div>

              <div className="stage-badge stage-3">Filtro 3 — GitHub Copilot / Codex no VSCode</div>
              <div className="prompt-box">
                <div className="prompt-label">GERAÇÃO DE CÓDIGO NO VSCODE</div>
                <p>Após receber o plano refinado, use no terminal integrado do VSCode (ou Codex):</p>
                <br />
                <div className="code-block">
                  <code>
                    {`// Prompt para o Copilot no VSCode:\n// Crie a estrutura inicial do projeto React + Vite\n// para um sistema de pizzaria com as páginas:\n// Home, Cardapio, Carrinho, Pedido, Admin\n// Use React Router v6, CSS Modules, e componentes funcionais\n// Inclua mock data de pizzas enquanto a API não está pronta\n\nnpm create vite@latest pizzaria-web -- --template react\ncd pizzaria-web && npm install react-router-dom`}
                  </code>
                </div>
              </div>
            </div>

            <div className="prompt-tip">
              <span>💡</span>
              <div>
                <strong>Técnicas de IA utilizadas neste prompt:</strong>
                <ul style={{ marginTop: 8, paddingLeft: 20 }}>
                  <li><strong>Role Prompting</strong> — "Você é um arquiteto de software especialista..."</li>
                  <li><strong>Few-Shot Context</strong> — Exemplos concretos de tecnologias e restrições</li>
                  <li><strong>Chain-of-Thought</strong> — Pipeline em etapas progressivas (Sprints)</li>
                  <li><strong>Constraint Injection</strong> — Restrições explícitas (celular, horas, custo zero)</li>
                  <li><strong>Output Formatting</strong> — Resultado esperado com estrutura definida</li>
                  <li><strong>Iterative Refinement</strong> — 3 filtros de melhoria progressiva</li>
                </ul>
              </div>
            </div>
          </Section>
        )}
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span>🍕 TCC Planner — Pizzaria App</span>
          <span>Informática · Ensino Médio Técnico · 2025</span>
          <span>React + Vite · Deploy: Vercel</span>
        </div>
      </footer>
    </div>
  )
}
