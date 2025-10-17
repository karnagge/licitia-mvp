# 📋 LicitIA - Plataforma SaaS de Gestão de Licitações com IA

Plataforma SaaS completa para auxílio na criação de documentos de licitações públicas com assistência de Inteligência Artificial.

## 🎯 Objetivo

Sistema completo que auxilia órgãos públicos, empresas e consultores na criação de documentos para licitações públicas, seguindo as leis brasileiras (Lei 14.133/2021) e utilizando templates especializados, com o poder da Inteligência Artificial para geração e validação de conteúdo.

## 📚 Documentação Completa

Acesse a **[documentação completa do projeto](./docs/README.md)** para informações detalhadas sobre:

- **[Arquitetura de Componentes](./docs/ARQUITETURA.md)** - Visão técnica completa da arquitetura
- **[Hierarquia de Módulos](./docs/MODULOS.md)** - Estrutura modular e organização do código
- **[Apresentação para Clientes](./docs/APRESENTACAO_CLIENTE.md)** - Proposta de valor e casos de uso
- **[Fluxos Técnicos](./docs/FLUXOS_TECNICOS.md)** - Diagramas de sequência e fluxos de dados

> 💡 **Recomendação**: Comece pela documentação apropriada ao seu perfil (desenvolvedor, arquiteto, produto ou comercial).

## 🚀 Stack Tecnológico

### Frontend (Atual MVP)
- **React 18** - Biblioteca JavaScript para interfaces
- **Vite** - Build tool moderna e rápida
- **React Router** - Navegação entre páginas (SPA)
- **Tailwind CSS** - Framework de estilização utilitária
- **React Context API** - Gerenciamento de estado global
- **React Toastify** - Notificações toast

### Backend (Planejado)
- **Node.js/Express** ou **Python/FastAPI** - API REST
- **PostgreSQL 15+** com **pgVector** - Banco de dados com busca vetorial
- **Redis** - Cache e sessões
- **S3/MinIO** - Armazenamento de arquivos
- **BullMQ/Celery** - Processamento assíncrono

### AI/ML (Planejado)
- **LangChain/LlamaIndex** - Orquestração de agentes
- **OpenAI GPT-4** - Geração de conteúdo
- **Anthropic Claude** - Alternativa/fallback
- **pgVector** - Embeddings e RAG

### Infraestrutura (Planejado)
- **Docker + Docker Compose** - Containerização
- **Kubernetes** - Orquestração (produção)
- **Prometheus + Grafana** - Observabilidade
- **GitHub Actions** - CI/CD

> 📖 Veja a **[arquitetura completa](./docs/ARQUITETURA.md)** para mais detalhes.

## 📁 Estrutura do Projeto

```
licitia-mvp/
├── docs/                   # 📚 Documentação completa
│   ├── README.md          # Índice da documentação
│   ├── ARQUITETURA.md     # Arquitetura de componentes
│   ├── MODULOS.md         # Hierarquia de módulos
│   ├── APRESENTACAO_CLIENTE.md  # Apresentação comercial
│   └── FLUXOS_TECNICOS.md # Fluxos e casos de uso técnicos
│
├── src/                   # Código-fonte frontend
│   ├── components/        # Componentes reutilizáveis
│   │   ├── layout/       # Header, Sidebar, Layout
│   │   ├── cards/        # ProjectCard, DocumentCard, TemplateCard
│   │   ├── forms/        # ProjectForm
│   │   ├── editor/       # Componentes do editor
│   │   └── chat/         # Componentes de chat
│   │
│   ├── pages/            # Páginas da aplicação
│   │   ├── Dashboard.jsx
│   │   ├── NewProject.jsx
│   │   ├── ProjectDetails.jsx
│   │   ├── Templates.jsx
│   │   ├── Chat.jsx
│   │   ├── Editor.jsx
│   │   └── Settings.jsx
│   │
│   ├── context/          # Context API
│   │   └── AppContext.jsx
│   │
│   ├── data/             # Dados mock
│   │   ├── projects.js
│   │   ├── templates.js
│   │   └── mockContent.js
│   │
│   ├── utils/            # Utilitários
│   │   ├── constants.js
│   │   └── helpers.js
│   │
│   ├── App.jsx           # Componente raiz com rotas
│   └── main.jsx          # Entry point
│
├── docker-compose.yml    # Setup Docker (futuro)
├── package.json          # Dependências
└── README.md            # Este arquivo
```

> 📖 Veja a **[hierarquia de módulos completa](./docs/MODULOS.md)** para entender a organização do código.

## 🧩 Funcionalidades Implementadas

### ✅ Gestão de Projetos
- Visualização de lista de projetos
- Criação de novos projetos de licitação
- Detalhamento de projetos com documentos
- Barra de progresso visual

### ✅ Gestão de Documentos
- Cards de documentos com status (completo, em andamento, pendente)
- Editor completo com 3 colunas:
  - Navegação de seções (esquerda)
  - Área de edição (centro)
  - Assistente IA (direita)
- Ferramentas de formatação
- Sugestões de IA simuladas

### ✅ Chat com IA
- Interface de chat contextual por projeto
- Mensagens de usuário e IA
- Input de mensagem com envio simulado

### ✅ Templates
- Biblioteca de templates
- Upload de novos templates (simulado)
- Gerenciamento (arquivar, excluir)
- Filtro por status (ativo/inativo)

### ✅ Navegação e UX
- Menu lateral fixo com navegação
- Header com logo e perfil
- Rotas funcionais entre todas as páginas
- Notificações toast para ações
- Design responsivo

## 🎨 Design System

### Cores
- **Azul primário:** `#3b82f6` - Botões principais, links
- **Roxo IA:** `#9333ea` - Funcionalidades de IA
- **Verde:** `#10b981` - Status completo, sucesso
- **Amarelo:** `#f59e0b` - Status em andamento
- **Cinza:** `#6b7280` - Textos secundários
- **Vermelho:** `#ef4444` - Excluir, erro

### Ícones (Emoji)
- 📋 Projeto
- 🏛️ Órgão
- 📊 Modalidade
- 📅 Data
- 💬 Chat
- ✨ IA
- 📄 Documento
- ✏️ Editar
- 💾 Salvar

## 🔄 Fluxos de Navegação

### Fluxo 1: Criar e Editar Documento
```
Dashboard → Projeto → Documento → Editor
```

### Fluxo 2: Chat com IA
```
Dashboard → Projeto → Chat
```

### Fluxo 3: Criar Novo Projeto
```
Dashboard → Novo Projeto → Dashboard
```

### Fluxo 4: Gerenciar Templates
```
Sidebar → Templates → Upload/Gerenciar
```

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js 16+ e npm

### Instalação
```bash
cd licitai-mvp
npm install
```

### Desenvolvimento
```bash
npm run dev
```

Acesse: `http://localhost:5173`

### Build para Produção
```bash
npm run build
npm run preview
```

## 📝 Dados Mock

O sistema utiliza dados mockados para simulação:
- **2 projetos** pré-cadastrados
- **5 templates** disponíveis
- **Conteúdo de exemplo** no editor
- **Mensagens de chat** simuladas

## 🎯 Roadmap de Desenvolvimento

### ✅ Fase 0: MVP (Atual)
- [x] Interface frontend completa
- [x] Componentes reutilizáveis
- [x] Navegação entre páginas
- [x] Mock de dados
- [x] Design system

### 🚧 Fase 1: Foundation (Próximos 2 meses)
- [ ] Setup de infraestrutura (Docker, PostgreSQL, Redis)
- [ ] Backend API básico
- [ ] Autenticação e multi-tenancy
- [ ] CRUD de organizações, usuários e projetos
- [ ] Migração de dados mock para banco real

### 🔮 Fase 2: Core Features (Mês 3-4)
- [ ] Editor de documentos com persistência
- [ ] Sistema de templates com upload
- [ ] Integração básica com IA (OpenAI)
- [ ] Sistema de compartilhamento e exportação PDF

### 🎯 Fase 3: AI & Advanced (Mês 5-6)
- [ ] Agent Orchestrator completo
- [ ] MCPs plugáveis
- [ ] RAG com pgVector
- [ ] Exportação multi-formato (DOCX, Excel, HTML)
- [ ] Validação legal automática

### 🚀 Fase 4: Scale & Polish (Mês 7-8)
- [ ] Observabilidade completa (Prometheus, Grafana)
- [ ] Performance optimization
- [ ] Testes automatizados (unit, integration, e2e)
- [ ] CI/CD pipeline
- [ ] Documentação de API (Swagger)

> 📖 Veja o **[roadmap detalhado na apresentação](./docs/APRESENTACAO_CLIENTE.md#-roadmap-futuro)** para mais informações.

## � Contato e Recursos

### 📚 Documentação
- **[Documentação Completa](./docs/README.md)** - Índice de toda documentação
- **[Arquitetura](./docs/ARQUITETURA.md)** - Para desenvolvedores e arquitetos
- **[Módulos](./docs/MODULOS.md)** - Para product managers e tech leads
- **[Apresentação](./docs/APRESENTACAO_CLIENTE.md)** - Para clientes e investidores
- **[Fluxos Técnicos](./docs/FLUXOS_TECNICOS.md)** - Diagramas de sequência

### 🤝 Time
- **Tech Lead**: tech@licitia.com.br
- **Product Manager**: product@licitia.com.br
- **Sales/Comercial**: contato@licitia.com.br
- **Suporte**: suporte@licitia.com.br

### 🌐 Links
- **Website**: www.licitia.com.br (em breve)
- **Demo**: [Agende uma demonstração](mailto:contato@licitia.com.br)

## 📄 Licença

Este projeto é propriedade da **LicitIA Inc.** Todos os direitos reservados.

---

**🚀 Transforme sua gestão de licitações com Inteligência Artificial!**

---

📅 **Última atualização**: Outubro 2025  
👥 **Mantenedores**: Equipe LicitIA
