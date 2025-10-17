# 📦 Hierarquia de Módulos - LicitIA SaaS

## Visão Geral dos Módulos

Esta documentação apresenta a estrutura modular completa do sistema LicitIA, organizada em camadas e módulos funcionais.

---

## 🎯 Diagrama Hierárquico de Módulos

```mermaid
graph TD
    Root[🏢 LicitIA Platform]
    
    %% Camada 1: Principais Módulos
    Root --> Frontend[🌐 Frontend Module]
    Root --> Backend[⚙️ Backend Module]
    Root --> AI[🤖 AI Module]
    Root --> Data[💾 Data Module]
    Root --> Infra[🔧 Infrastructure Module]
    
    %% Frontend
    Frontend --> UI[👁️ UI Components]
    Frontend --> Pages[📄 Pages]
    Frontend --> Services[🔌 Services]
    Frontend --> State[📊 State Management]
    
    UI --> Cards[🎴 Cards]
    UI --> Forms[📝 Forms]
    UI --> Layout[🏗️ Layout]
    UI --> Editor[✏️ Editor Components]
    UI --> Chat[💬 Chat Components]
    
    Pages --> Dashboard[📊 Dashboard]
    Pages --> Projects[📋 Projects]
    Pages --> Templates[📑 Templates]
    Pages --> Settings[⚙️ Settings]
    Pages --> EditorPage[✏️ Editor]
    Pages --> ChatPage[💬 Chat]
    
    %% Backend
    Backend --> Core[🎯 Core Services]
    Backend --> Integration[🔗 Integration Layer]
    Backend --> Security[🔒 Security]
    
    Core --> ProjectSvc[📋 Project Service]
    Core --> DocumentSvc[📄 Document Service]
    Core --> TemplateSvc[📑 Template Service]
    Core --> ChatSvc[💬 Chat Service]
    Core --> ShareSvc[🔗 Share Service]
    Core --> UserSvc[👤 User Service]
    Core --> OrgSvc[🏢 Organization Service]
    
    %% AI Module
    AI --> Orchestrator[🎭 Agent Orchestrator]
    AI --> Agents[🤖 Specialized Agents]
    AI --> MCPs[🔌 MCP Plugins]
    
    Agents --> DocAgent[📝 Document Agent]
    Agents --> LegalAgent[⚖️ Legal Agent]
    Agents --> QAAgent[💡 Q&A Agent]
    Agents --> AnalysisAgent[🔍 Analysis Agent]
    
    MCPs --> SearchMCP[🔎 Search MCP]
    MCPs --> DBMCP[💾 Database MCP]
    MCPs --> FileMCP[📁 File MCP]
    MCPs --> APIMCP[🌐 API MCP]
    
    %% Data Module
    Data --> Database[🗄️ PostgreSQL]
    Data --> Cache[⚡ Redis Cache]
    Data --> Storage[📦 Object Storage]
    
    Database --> CoreTables[📊 Core Tables]
    Database --> VectorDB[🧠 Vector Store]
    Database --> Audit[📋 Audit Logs]
    
    %% Infrastructure
    Infra --> Monitoring[📊 Monitoring]
    Infra --> Deployment[🚀 Deployment]
    Infra --> DevOps[🔧 DevOps]
    
    Monitoring --> Metrics[📈 Metrics]
    Monitoring --> Logs[📝 Logs]
    Monitoring --> Traces[🔍 Traces]
    
    style Root fill:#8b5cf6
    style Frontend fill:#60a5fa
    style Backend fill:#34d399
    style AI fill:#f472b6
    style Data fill:#fbbf24
    style Infra fill:#f87171
```

---

## 📱 Módulo 1: Frontend

### 🎯 Objetivo
Interface de usuário moderna, responsiva e intuitiva para interação com a plataforma.

### 🏗️ Estrutura de Submódulos

```mermaid
graph LR
    FE[Frontend Module]
    
    FE --> UI[UI Components]
    FE --> Pages[Pages]
    FE --> Services[Services]
    FE --> State[State Management]
    FE --> Utils[Utilities]
    FE --> Hooks[Custom Hooks]
    
    style FE fill:#60a5fa
    style UI fill:#93c5fd
    style Pages fill:#93c5fd
    style Services fill:#93c5fd
```

#### **1.1 UI Components** 🎨

Biblioteca de componentes reutilizáveis.

##### **Cards** 🎴
- **ProjectCard**: Exibição de projetos
  - Mostra nome, órgão, modalidade, progresso
  - Ações: editar, visualizar, excluir
  - Visual: card com gradiente e ícones
  
- **DocumentCard**: Exibição de documentos
  - Status visual (completo, em andamento, pendente)
  - Data de criação/modificação
  - Ações: editar, baixar, compartilhar
  
- **TemplateCard**: Exibição de templates
  - Categoria, órgão, descrição
  - Badge de status (ativo/inativo)
  - Ações: usar, editar, arquivar

**Tecnologias**: React, Tailwind CSS

**Props Compartilhadas**:
```jsx
{
  id: string,
  title: string,
  description?: string,
  onClick?: () => void,
  actions?: Action[]
}
```

##### **Forms** 📝
- **ProjectForm**: Criação/edição de projetos
  - Campos: nome, órgão, modalidade, prazo
  - Validação em tempo real
  - Upload de documentos iniciais
  
- **UserForm**: Gestão de usuários
- **OrganizationForm**: Configuração de organização
- **TemplateForm**: Upload e categorização de templates

**Validação**: React Hook Form + Zod Schema

##### **Layout** 🏗️
- **Header**: Barra superior
  - Logo, nome da organização
  - Notificações, perfil do usuário
  - Menu responsivo (mobile)
  
- **Sidebar**: Menu lateral
  - Navegação principal
  - Ícones e labels
  - Collapse/expand
  
- **Layout**: Container principal
  - Integração Header + Sidebar + Content
  - Responsive grid

##### **Editor Components** ✏️
- **EditorToolbar**: Barra de ferramentas
  - Formatação (bold, italic, lists)
  - Inserção (tabelas, imagens)
  - Ações (salvar, exportar)
  
- **EditorContent**: Área de edição
  - Rich text editor (TipTap/Slate)
  - Syntax highlighting para código
  - Auto-save
  
- **EditorSidebar**: Navegação de seções
  - Árvore de seções
  - Jump to section
  - Progress indicator
  
- **EditorAssistant**: Painel de IA
  - Sugestões contextuais
  - Chat rápido
  - Templates de texto

##### **Chat Components** 💬
- **ChatMessage**: Mensagem individual
  - Avatar (usuário/IA)
  - Timestamp
  - Markdown rendering
  
- **ChatInput**: Campo de entrada
  - Textarea expansível
  - Botão enviar
  - Shortcuts (Ctrl+Enter)

#### **1.2 Pages** 📄

Páginas completas da aplicação.

##### **Dashboard** 📊
**Rota**: `/`

**Funcionalidade**:
- Visão geral de todos os projetos
- Filtros (status, órgão, data)
- Estatísticas rápidas (total projetos, documentos, progresso médio)
- Ações rápidas (novo projeto)

**Componentes**:
- Grid de ProjectCards
- Barra de busca e filtros
- Estatísticas (cards com números)

##### **Projects** 📋
**Rotas**: 
- `/novo-projeto` - Criação
- `/projeto/:id` - Detalhes

**Funcionalidade (Detalhes)**:
- Informações do projeto
- Lista de documentos
- Membros da equipe
- Chat contextual
- Histórico de atividades

**Componentes**:
- ProjectForm
- DocumentCard (lista)
- MemberList
- ActivityTimeline

##### **Templates** 📑
**Rota**: `/templates`

**Funcionalidade**:
- Biblioteca de templates
- Upload de novos templates
- Categorização e busca
- Preview de templates
- Gerenciamento (ativar/desativar/excluir)

**Componentes**:
- TemplateCard (grid)
- Upload modal
- Filtros por categoria/órgão

##### **Editor** ✏️
**Rota**: `/editor/:projectId/:documentId`

**Funcionalidade**:
- Edição completa de documentos
- 3 colunas: navegação | conteúdo | assistente IA
- Auto-save
- Versionamento
- Sugestões de IA em tempo real

**Componentes**:
- EditorToolbar
- EditorContent
- EditorSidebar
- EditorAssistant

##### **Chat** 💬
**Rota**: `/chat/:projectId`

**Funcionalidade**:
- Conversação contextual com IA
- Histórico de mensagens
- Busca em mensagens
- Exportar conversa

**Componentes**:
- ChatMessage (lista)
- ChatInput
- Sidebar com histórico

##### **Settings** ⚙️
**Rota**: `/configuracoes`

**Funcionalidade**:
- Perfil do usuário
- Configurações de organização
- Integrações
- Billing (planos)
- Membros e permissões

**Componentes**:
- Tabs (Perfil, Organização, Integrações, etc)
- Formulários específicos

#### **1.3 Services** 🔌

Camada de comunicação com API.

```javascript
// api/projectService.js
export const projectService = {
  list: (filters) => api.get('/projects', { params: filters }),
  get: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
}
```

**Serviços**:
- `apiClient.js` - Axios configurado (base URL, interceptors)
- `projectService.js` - Operações de projetos
- `documentService.js` - Operações de documentos
- `templateService.js` - Operações de templates
- `chatService.js` - Operações de chat
- `userService.js` - Operações de usuários
- `authService.js` - Login, registro, logout

**Features**:
- Request/Response interceptors
- Retry logic
- Error handling global
- Token refresh automático

#### **1.4 State Management** 📊

Gerenciamento de estado global.

**Opções**:
- **Context API** (atual) - Para MVP
- **Zustand** (recomendado) - Para produção
- **Redux Toolkit** - Para apps muito complexos

**Stores**:
```javascript
// stores/authStore.js
export const useAuthStore = create((set) => ({
  user: null,
  organization: null,
  login: (user) => set({ user }),
  logout: () => set({ user: null }),
}))

// stores/projectStore.js
export const useProjectStore = create((set) => ({
  projects: [],
  currentProject: null,
  setProjects: (projects) => set({ projects }),
  selectProject: (id) => set({ currentProject: id }),
}))
```

#### **1.5 Custom Hooks** 🎣

Hooks reutilizáveis para lógica comum.

```javascript
// hooks/useProject.js
export const useProject = (id) => {
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    projectService.get(id).then(setProject).finally(() => setLoading(false))
  }, [id])
  
  return { project, loading, refetch: () => {...} }
}

// hooks/useDebounce.js
// hooks/useLocalStorage.js
// hooks/useAuth.js
// hooks/useWebSocket.js
```

---

## ⚙️ Módulo 2: Backend

### 🎯 Objetivo
API RESTful robusta, escalável e segura para todas as operações do sistema.

### 🏗️ Estrutura de Submódulos

```mermaid
graph TD
    BE[Backend Module]
    
    BE --> Gateway[API Gateway]
    BE --> Core[Core Services]
    BE --> Integration[Integration Layer]
    BE --> Security[Security Module]
    BE --> Jobs[Background Jobs]
    
    Gateway --> Auth[Authentication]
    Gateway --> RateLimit[Rate Limiting]
    Gateway --> Validation[Validation]
    
    Core --> Project[Project Service]
    Core --> Document[Document Service]
    Core --> Template[Template Service]
    Core --> Chat[Chat Service]
    Core --> Share[Share Service]
    Core --> User[User Service]
    Core --> Org[Organization Service]
    
    style BE fill:#34d399
    style Core fill:#6ee7b7
```

#### **2.1 API Gateway** 🚪

Ponto único de entrada para todas as requisições.

**Responsabilidades**:
- Roteamento de requisições
- Autenticação/Autorização
- Rate limiting
- Request/Response transformation
- Logging e monitoring

**Tecnologia**: Express.js (Node) ou FastAPI (Python)

**Middleware Stack**:
```javascript
app.use(cors())                    // CORS
app.use(helmet())                  // Security headers
app.use(morgan('combined'))        // Logging
app.use(compression())             // Response compression
app.use(express.json())            // JSON parser
app.use(rateLimiter)               // Rate limiting
app.use(authMiddleware)            // Authentication
app.use(tenantMiddleware)          // Tenant isolation
```

**Rotas Principais**:
```
POST   /auth/login
POST   /auth/register
POST   /auth/refresh

GET    /projects
POST   /projects
GET    /projects/:id
PUT    /projects/:id
DELETE /projects/:id

GET    /documents
POST   /documents
GET    /documents/:id
PUT    /documents/:id
DELETE /documents/:id

POST   /chat/message
GET    /chat/:conversationId

POST   /exports/:documentId
GET    /shares/:token
```

#### **2.2 Core Services** 🎯

Serviços de negócio principais.

##### **Project Service** 📋

**Responsabilidade**: Gerenciamento completo de projetos

**Operações**:
- `createProject(data)` - Criar novo projeto
- `listProjects(filters, organizationId)` - Listar com filtros
- `getProject(id, organizationId)` - Obter detalhes
- `updateProject(id, data, organizationId)` - Atualizar
- `deleteProject(id, organizationId)` - Soft delete
- `addMember(projectId, userId, role)` - Adicionar membro
- `updateStatus(projectId, status)` - Atualizar status

**Business Logic**:
- Validação de dados
- Controle de acesso (RBAC)
- Auditoria (quem criou, quando, mudanças)
- Notificações (novo projeto, mudança de status)

**Database Tables**:
```sql
projects (
  id, organization_id, name, description, 
  organ, modality, deadline, status, 
  created_by, created_at, updated_at, deleted_at
)

project_members (
  project_id, user_id, role, added_at
)

project_activity (
  id, project_id, user_id, action, 
  details, created_at
)
```

##### **Document Service** 📄

**Responsabilidade**: Gerenciamento de documentos

**Operações**:
- `createDocument(projectId, name, templateId?)` - Criar
- `getDocument(id)` - Obter com conteúdo
- `updateContent(id, content)` - Atualizar conteúdo
- `saveVersion(id, message)` - Salvar versão
- `listVersions(id)` - Histórico de versões
- `export(id, format)` - Exportar (PDF, DOCX, etc)
- `generateSection(id, sectionId, prompt)` - IA gera seção

**Features**:
- Auto-save (via WebSocket ou polling)
- Versionamento automático
- Diff entre versões
- Lock de edição (evitar conflitos)
- Colaboração real-time (futuro)

**Database Tables**:
```sql
documents (
  id, project_id, name, template_id,
  content (JSONB), status, version,
  locked_by, locked_at,
  created_by, created_at, updated_at
)

document_versions (
  id, document_id, version, content,
  message, created_by, created_at
)

document_sections (
  id, document_id, title, content,
  order, parent_id
)
```

**Content Structure** (JSONB):
```json
{
  "format": "slate",
  "sections": [
    {
      "id": "section-1",
      "title": "1. Introdução",
      "content": [...],
      "subsections": [...]
    }
  ]
}
```

##### **Template Service** 📑

**Responsabilidade**: Gerenciamento de templates

**Operações**:
- `uploadTemplate(file, metadata)` - Upload
- `listTemplates(filters)` - Listar
- `getTemplate(id)` - Obter
- `parseTemplate(file)` - Extrair estrutura
- `updateTemplate(id, data)` - Atualizar
- `archiveTemplate(id)` - Arquivar
- `duplicateTemplate(id, newName)` - Duplicar

**Features**:
- Upload de DOCX, PDF (extrai texto)
- Parsing inteligente de seções
- Categorização automática (IA)
- Templates públicos vs privados
- Versionamento de templates

**Database Tables**:
```sql
templates (
  id, organization_id, name, description,
  category, organ, file_path, structure (JSONB),
  is_public, status, downloads_count,
  created_by, created_at, updated_at
)

template_categories (
  id, name, description
)
```

##### **Chat Service** 💬

**Responsabilidade**: Gerenciamento de conversas

**Operações**:
- `createConversation(projectId, userId)` - Nova conversa
- `sendMessage(conversationId, message)` - Enviar
- `getMessages(conversationId, limit, offset)` - Histórico
- `generateResponse(conversationId, message)` - IA responde
- `searchMessages(conversationId, query)` - Buscar

**Features**:
- Contexto do projeto na conversa
- RAG (busca em documentos do projeto)
- Streaming de respostas (Server-Sent Events)
- Histórico paginado

**Database Tables**:
```sql
conversations (
  id, project_id, user_id, title,
  context (JSONB), created_at, updated_at
)

messages (
  id, conversation_id, role (user/assistant),
  content, metadata (JSONB), created_at
)
```

**Integração com AI Module**:
```javascript
// chatService.js
async generateResponse(conversationId, userMessage) {
  const conversation = await this.getConversation(conversationId)
  const context = await this.buildContext(conversation.project_id)
  
  const response = await aiOrchestrator.chat({
    messages: [...history, userMessage],
    context: context,
    agent: 'legal_qa'
  })
  
  return response
}
```

##### **Share Service** 🔗

**Responsabilidade**: Compartilhamento e exportação

**Operações**:
- `createShare(resourceType, resourceId, options)` - Criar share
- `getShareByToken(token)` - Acesso via token
- `revokeShare(shareId)` - Revogar
- `trackAccess(shareId)` - Rastrear acessos
- `exportDocument(documentId, format)` - Exportar

**Features**:
- Links públicos/privados
- Expiração configurável
- Senha opcional
- Limite de acessos
- Analytics (visualizações, downloads)

**Formatos de Exportação**:
- PDF (via Puppeteer ou PDFKit)
- DOCX (via docx library)
- HTML (template engine)
- Excel (via ExcelJS) - para tabelas/dados

**Database Tables**:
```sql
shares (
  id, resource_type, resource_id,
  token, password_hash, expires_at,
  max_accesses, access_count,
  created_by, created_at
)

share_accesses (
  id, share_id, ip_address, user_agent,
  accessed_at
)
```

##### **User Service** 👤

**Responsabilidade**: Gerenciamento de usuários

**Operações**:
- `register(email, password, name)` - Registro
- `login(email, password)` - Login
- `updateProfile(userId, data)` - Atualizar perfil
- `changePassword(userId, oldPassword, newPassword)` - Trocar senha
- `resetPassword(email)` - Recuperação de senha
- `enableMFA(userId)` - Ativar MFA
- `getUserActivity(userId)` - Atividade do usuário

**Segurança**:
- Hashing de senhas (bcrypt)
- Rate limiting em login
- Account lockout após N tentativas
- Email verification
- MFA (TOTP) opcional

**Database Tables**:
```sql
users (
  id, email, password_hash, name, avatar,
  organization_id, role, status,
  email_verified_at, mfa_enabled, mfa_secret,
  last_login_at, created_at, updated_at
)

user_sessions (
  id, user_id, token, expires_at,
  ip_address, user_agent, created_at
)

password_resets (
  email, token, expires_at, created_at
)
```

##### **Organization Service** 🏢

**Responsabilidade**: Gerenciamento de organizações (multi-tenancy)

**Operações**:
- `createOrganization(data)` - Criar organização
- `updateOrganization(id, data)` - Atualizar
- `addMember(orgId, userId, role)` - Adicionar membro
- `removeMember(orgId, userId)` - Remover membro
- `updateMemberRole(orgId, userId, role)` - Atualizar role
- `getSubscription(orgId)` - Plano atual
- `updateSubscription(orgId, plan)` - Mudar plano

**Features**:
- Subdomain/slug único
- Settings customizáveis por org
- Billing e subscription management
- Usage metrics (projetos, usuários, AI tokens)
- Quotas por plano

**Database Tables**:
```sql
organizations (
  id, name, slug, logo, domain,
  plan, status, settings (JSONB),
  created_at, updated_at
)

organization_members (
  organization_id, user_id, role,
  joined_at
)

subscriptions (
  id, organization_id, plan, status,
  current_period_start, current_period_end,
  stripe_subscription_id
)

usage_metrics (
  id, organization_id, date,
  projects_count, documents_count,
  ai_tokens_used, storage_used
)
```

**Plans**:
```javascript
const PLANS = {
  free: { projects: 3, users: 2, ai_requests: 100 },
  starter: { projects: 20, users: 10, ai_requests: 1000 },
  professional: { projects: 100, users: 50, ai_requests: 10000 },
  enterprise: { projects: -1, users: -1, ai_requests: -1 }
}
```

#### **2.3 Integration Layer** 🔗

**Responsabilidade**: Integrações externas

**Integrações**:
- **Email** (SendGrid, Mailgun)
- **Storage** (AWS S3, MinIO)
- **Payment** (Stripe, Paddle)
- **Analytics** (Mixpanel, Amplitude)
- **External APIs** (órgãos públicos, legislação)

**Exemplo - Email Service**:
```javascript
// services/emailService.js
class EmailService {
  async sendWelcome(user) {
    await this.send({
      to: user.email,
      template: 'welcome',
      data: { name: user.name }
    })
  }
  
  async sendPasswordReset(user, token) { ... }
  async sendInvitation(user, organization) { ... }
}
```

#### **2.4 Security Module** 🔒

**Componentes**:

1. **Authentication Middleware**
   - Valida JWT token
   - Carrega usuário no request

2. **Authorization Middleware**
   - Valida permissões RBAC
   - Resource-level checks

3. **Tenant Isolation Middleware**
   - Extrai organization_id do token
   - Injeta em queries

4. **Rate Limiter**
   - Limites por endpoint
   - Limites por usuário/org

5. **Input Validation**
   - Schema validation (Zod/Joi)
   - Sanitization (XSS, SQL Injection)

**Exemplo**:
```javascript
// middleware/auth.js
async function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ error: 'No token' })
  
  const payload = jwt.verify(token, JWT_SECRET)
  req.user = await User.findById(payload.userId)
  req.organizationId = payload.organizationId
  
  next()
}

// middleware/rbac.js
function requireRole(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' })
    }
    next()
  }
}
```

#### **2.5 Background Jobs** 🔄

**Responsabilidade**: Processamento assíncrono

**Tecnologia**: BullMQ (Node) ou Celery (Python)

**Jobs**:
- **Email sending** - Envio de emails em massa
- **Document export** - Geração de PDFs (demorado)
- **AI processing** - Geração de conteúdo extenso
- **Analytics aggregation** - Cálculos de métricas
- **Cleanup** - Limpeza de dados expirados

**Exemplo**:
```javascript
// jobs/exportJob.js
export const exportQueue = new Queue('export', { connection: redis })

exportQueue.process(async (job) => {
  const { documentId, format, userId } = job.data
  
  const document = await Document.findById(documentId)
  const file = await generatePDF(document)
  const url = await uploadToS3(file)
  
  await notifyUser(userId, { url, documentId })
  
  return { url }
})

// Enqueue job
await exportQueue.add('export-pdf', {
  documentId: '123',
  format: 'pdf',
  userId: 'user-1'
})
```

---

## 🤖 Módulo 3: AI (Inteligência Artificial)

### 🎯 Objetivo
Orquestração de agentes de IA especializados para geração e análise de conteúdo.

### 🏗️ Estrutura

```mermaid
graph TD
    AI[AI Module]
    
    AI --> Orchestrator[Agent Orchestrator]
    AI --> Agents[Specialized Agents]
    AI --> MCPs[MCP Plugins]
    AI --> Providers[AI Providers]
    
    Orchestrator --> Router[Request Router]
    Orchestrator --> Context[Context Manager]
    Orchestrator --> Memory[Memory Store]
    
    Agents --> DocGen[Document Generator]
    Agents --> Legal[Legal Compliance]
    Agents --> QA[Q&A Agent]
    Agents --> Analysis[Template Analysis]
    
    MCPs --> Search[Search MCP]
    MCPs --> DB[Database MCP]
    MCPs --> File[File MCP]
    MCPs --> API[API Integration MCP]
    
    style AI fill:#f472b6
    style Agents fill:#fda4af
    style MCPs fill:#fda4af
```

#### **3.1 Agent Orchestrator** 🎭

**Responsabilidade**: Roteamento e coordenação de agentes

**Funcionalidades**:
- Analisar requisição e escolher agente apropriado
- Gerenciar contexto e memória
- Combinar múltiplos agentes (chain of thought)
- Fallback entre provedores de IA

**Fluxo**:
```javascript
class AgentOrchestrator {
  async process(request) {
    // 1. Analyze intent
    const intent = await this.analyzeIntent(request.message)
    
    // 2. Select agent
    const agent = this.selectAgent(intent)
    
    // 3. Build context
    const context = await this.buildContext(request.projectId)
    
    // 4. Execute with retry
    const response = await this.executeWithRetry(agent, {
      message: request.message,
      context: context
    })
    
    // 5. Store in memory
    await this.memory.store(request.conversationId, response)
    
    return response
  }
  
  selectAgent(intent) {
    const mapping = {
      'document_generation': this.agents.documentGenerator,
      'legal_question': this.agents.legalQA,
      'template_analysis': this.agents.templateAnalysis,
      'general_question': this.agents.generalQA
    }
    return mapping[intent] || mapping.general_question
  }
}
```

**Context Building**:
```javascript
async buildContext(projectId) {
  const project = await Project.findById(projectId)
  const documents = await Document.find({ project_id: projectId })
  const templates = await Template.find({ category: project.category })
  
  // Semantic search for relevant past conversations
  const relevantChats = await this.vectorSearch(project.description)
  
  return {
    project: project,
    documents: documents.map(d => ({ id: d.id, name: d.name, summary: d.summary })),
    templates: templates,
    relevantContext: relevantChats
  }
}
```

#### **3.2 Specialized Agents** 🤖

##### **Document Generator Agent** 📝

**Responsabilidade**: Geração de conteúdo de documentos

**Capabilities**:
- Gerar seções completas baseado em templates
- Seguir estrutura de documentos de licitação
- Adaptar linguagem formal/técnica
- Incluir referências legais

**Prompt Template**:
```
Você é um especialista em documentação de licitações públicas brasileiras.

Contexto do Projeto:
- Órgão: {organ}
- Modalidade: {modality}
- Objeto: {object}

Tarefa: Gerar a seção "{section_name}" do documento "{document_name}".

Requisitos:
- Seguir Lei 14.133/2021
- Linguagem formal e técnica
- Estrutura clara e organizada
- Incluir artigos relevantes da lei

Template de Referência:
{template_content}

Gere o conteúdo:
```

##### **Legal Compliance Agent** ⚖️

**Responsabilidade**: Validação de conformidade legal

**Capabilities**:
- Validar se documento segue legislação
- Identificar cláusulas obrigatórias faltantes
- Sugerir melhorias de conformidade
- Referenciar artigos específicos

**Exemplo de Uso**:
```javascript
const compliance = await legalAgent.validate(document)

// Response:
{
  isCompliant: false,
  issues: [
    {
      severity: 'high',
      section: '3.2 Critérios de Julgamento',
      issue: 'Falta especificação de critérios objetivos',
      suggestion: 'Incluir critérios mensuráveis conforme Art. 33 da Lei 14.133/2021',
      reference: 'Art. 33, Lei 14.133/2021'
    }
  ],
  score: 75
}
```

##### **Q&A Agent** 💡

**Responsabilidade**: Responder perguntas sobre licitações

**Capabilities**:
- RAG sobre documentos do projeto
- Busca em base de conhecimento
- Respostas contextualizadas
- Sugestões proativas

**RAG Implementation**:
```javascript
async answer(question, projectId) {
  // 1. Generate embedding for question
  const questionEmbedding = await this.embeddings.generate(question)
  
  // 2. Vector search in project documents
  const relevantDocs = await this.vectorDB.search(questionEmbedding, {
    filters: { project_id: projectId },
    limit: 5
  })
  
  // 3. Search in knowledge base
  const knowledgeBase = await this.vectorDB.search(questionEmbedding, {
    filters: { type: 'legislation' },
    limit: 3
  })
  
  // 4. Generate answer with context
  const context = [...relevantDocs, ...knowledgeBase]
  const answer = await this.llm.generate({
    system: 'Você é um especialista em licitações...',
    context: context,
    question: question
  })
  
  return {
    answer: answer,
    sources: context.map(c => ({ id: c.id, title: c.title }))
  }
}
```

##### **Template Analysis Agent** 🔍

**Responsabilidade**: Análise de templates

**Capabilities**:
- Extrair estrutura de templates
- Identificar seções e campos
- Categorização automática
- Similaridade entre templates

**Exemplo**:
```javascript
const analysis = await templateAgent.analyze(templateFile)

// Response:
{
  structure: {
    sections: [
      { title: '1. Introdução', level: 1, wordCount: 350 },
      { title: '1.1 Objeto', level: 2, wordCount: 120 },
      { title: '2. Critérios', level: 1, wordCount: 500 }
    ]
  },
  category: 'Pregão Eletrônico',
  organ: 'Tribunal de Contas',
  fields: [
    { name: 'objeto', type: 'text', required: true },
    { name: 'valor_estimado', type: 'number', required: true }
  ]
}
```

#### **3.3 MCP Plugins** 🔌

**Arquitetura**: Sistema de plugins escalável

Cada MCP é um módulo independente que pode ser plugado dinamicamente.

##### **Search MCP** 🔎

**Capabilities**:
- Full-text search em documentos
- Semantic search com embeddings
- Busca em legislação
- Filtros avançados

**Interface**:
```javascript
class SearchMCP {
  async search(query, options) {
    const { type, filters, limit } = options
    
    if (type === 'semantic') {
      return await this.semanticSearch(query, filters, limit)
    } else {
      return await this.fullTextSearch(query, filters, limit)
    }
  }
}
```

##### **Database MCP** 💾

**Capabilities**:
- Query natural language → SQL
- Aggregations e estatísticas
- Read-only para segurança

**Exemplo**:
```javascript
// Natural language query
"Quantos projetos foram criados no último mês?"

// MCP converts to SQL
const sql = `
  SELECT COUNT(*) 
  FROM projects 
  WHERE created_at >= NOW() - INTERVAL '1 month'
    AND organization_id = $1
`
```

##### **File MCP** 📁

**Capabilities**:
- Upload para object storage
- Download com pre-signed URLs
- Parsing de arquivos (PDF, DOCX)
- Image processing

##### **API Integration MCP** 🌐

**Capabilities**:
- Integração com APIs externas
- Caching de respostas
- Rate limiting próprio
- Retry logic

**Exemplos de APIs**:
- ComprasNet (portal de compras do governo)
- APIs de órgãos públicos
- APIs de legislação

#### **3.4 AI Providers** 🧠

**Provedor Primário**: OpenAI GPT-4

**Configuração**:
```javascript
const providers = {
  openai: {
    models: ['gpt-4-turbo', 'gpt-4', 'gpt-3.5-turbo'],
    apiKey: process.env.OPENAI_API_KEY,
    maxTokens: 8000,
    temperature: 0.7
  },
  anthropic: {
    models: ['claude-3-opus', 'claude-3-sonnet'],
    apiKey: process.env.ANTHROPIC_API_KEY
  },
  local: {
    models: ['llama-3-70b', 'mistral-8x7b'],
    endpoint: 'http://localhost:8000'
  }
}
```

**Cost Management**:
```javascript
class CostTracker {
  async trackUsage(orgId, model, tokens) {
    const cost = this.calculateCost(model, tokens)
    
    await UsageMetrics.increment(orgId, {
      ai_tokens_used: tokens,
      ai_cost: cost
    })
    
    // Check quota
    const usage = await UsageMetrics.getMonthly(orgId)
    const plan = await Organization.getPlan(orgId)
    
    if (usage.ai_tokens_used > plan.limits.ai_tokens) {
      throw new Error('AI token quota exceeded')
    }
  }
}
```

---

## 💾 Módulo 4: Data

### 🎯 Objetivo
Camada de persistência robusta e escalável.

### 🏗️ Estrutura

```mermaid
graph LR
    Data[Data Module]
    
    Data --> PG[PostgreSQL]
    Data --> Redis[Redis]
    Data --> Storage[Object Storage]
    
    PG --> Core[Core Tables]
    PG --> Vector[pgVector]
    PG --> Audit[Audit Logs]
    
    Redis --> Session[Sessions]
    Redis --> Cache[Cache]
    Redis --> Queue[Queue]
    
    Storage --> Uploads[Uploads]
    Storage --> Exports[Exports]
    Storage --> Public[Public]
    
    style Data fill:#fbbf24
    style PG fill:#fde68a
    style Redis fill:#fde68a
    style Storage fill:#fde68a
```

#### **4.1 PostgreSQL** 🐘

**Schema Completo**:

```sql
-- ========================================
-- MULTI-TENANCY & USERS
-- ========================================

CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  logo VARCHAR(500),
  domain VARCHAR(255),
  plan VARCHAR(50) DEFAULT 'free',
  status VARCHAR(20) DEFAULT 'active',
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  avatar VARCHAR(500),
  organization_id UUID REFERENCES organizations(id),
  role VARCHAR(50) DEFAULT 'member',
  status VARCHAR(20) DEFAULT 'active',
  email_verified_at TIMESTAMP,
  mfa_enabled BOOLEAN DEFAULT FALSE,
  mfa_secret VARCHAR(100),
  last_login_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_users_organization ON users(organization_id);
CREATE INDEX idx_users_email ON users(email);

-- ========================================
-- PROJECTS
-- ========================================

CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID REFERENCES organizations(id) NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  organ VARCHAR(255),
  modality VARCHAR(100),
  deadline DATE,
  status VARCHAR(50) DEFAULT 'draft',
  progress INTEGER DEFAULT 0,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  deleted_at TIMESTAMP
);

CREATE INDEX idx_projects_org ON projects(organization_id);
CREATE INDEX idx_projects_status ON projects(status);

CREATE TABLE project_members (
  project_id UUID REFERENCES projects(id),
  user_id UUID REFERENCES users(id),
  role VARCHAR(50) DEFAULT 'viewer',
  added_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (project_id, user_id)
);

-- ========================================
-- DOCUMENTS
-- ========================================

CREATE TABLE documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) NOT NULL,
  template_id UUID REFERENCES templates(id),
  name VARCHAR(255) NOT NULL,
  content JSONB DEFAULT '{}',
  status VARCHAR(50) DEFAULT 'draft',
  version INTEGER DEFAULT 1,
  locked_by UUID REFERENCES users(id),
  locked_at TIMESTAMP,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_documents_project ON documents(project_id);

CREATE TABLE document_versions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  document_id UUID REFERENCES documents(id) NOT NULL,
  version INTEGER NOT NULL,
  content JSONB NOT NULL,
  message TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

-- ========================================
-- TEMPLATES
-- ========================================

CREATE TABLE templates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID REFERENCES organizations(id),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  organ VARCHAR(255),
  file_path VARCHAR(500),
  structure JSONB DEFAULT '{}',
  is_public BOOLEAN DEFAULT FALSE,
  status VARCHAR(20) DEFAULT 'active',
  downloads_count INTEGER DEFAULT 0,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_templates_org ON templates(organization_id);
CREATE INDEX idx_templates_category ON templates(category);
CREATE INDEX idx_templates_public ON templates(is_public) WHERE is_public = TRUE;

-- ========================================
-- CHAT & CONVERSATIONS
-- ========================================

CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES projects(id) NOT NULL,
  user_id UUID REFERENCES users(id) NOT NULL,
  title VARCHAR(255),
  context JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_conversations_project ON conversations(project_id);

CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES conversations(id) NOT NULL,
  role VARCHAR(20) NOT NULL, -- 'user' or 'assistant'
  content TEXT NOT NULL,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_messages_conversation ON messages(conversation_id);

-- ========================================
-- EMBEDDINGS (pgVector)
-- ========================================

CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE embeddings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  entity_type VARCHAR(50) NOT NULL,
  entity_id UUID NOT NULL,
  content TEXT NOT NULL,
  embedding vector(1536), -- OpenAI embedding dimension
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_embeddings_entity ON embeddings(entity_type, entity_id);
CREATE INDEX idx_embeddings_vector ON embeddings USING ivfflat (embedding vector_cosine_ops);

-- ========================================
-- SHARES
-- ========================================

CREATE TABLE shares (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  resource_type VARCHAR(50) NOT NULL,
  resource_id UUID NOT NULL,
  token VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  expires_at TIMESTAMP,
  max_accesses INTEGER,
  access_count INTEGER DEFAULT 0,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_shares_token ON shares(token);
CREATE INDEX idx_shares_resource ON shares(resource_type, resource_id);

CREATE TABLE share_accesses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  share_id UUID REFERENCES shares(id) NOT NULL,
  ip_address INET,
  user_agent TEXT,
  accessed_at TIMESTAMP DEFAULT NOW()
);

-- ========================================
-- SUBSCRIPTIONS & BILLING
-- ========================================

CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID REFERENCES organizations(id) UNIQUE NOT NULL,
  plan VARCHAR(50) NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  current_period_start DATE NOT NULL,
  current_period_end DATE NOT NULL,
  stripe_subscription_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE usage_metrics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID REFERENCES organizations(id) NOT NULL,
  date DATE NOT NULL,
  projects_count INTEGER DEFAULT 0,
  documents_count INTEGER DEFAULT 0,
  ai_tokens_used INTEGER DEFAULT 0,
  ai_cost DECIMAL(10, 2) DEFAULT 0,
  storage_used BIGINT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(organization_id, date)
);

CREATE INDEX idx_usage_org_date ON usage_metrics(organization_id, date DESC);

-- ========================================
-- AUDIT LOGS
-- ========================================

CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  organization_id UUID REFERENCES organizations(id),
  user_id UUID REFERENCES users(id),
  action VARCHAR(100) NOT NULL,
  resource_type VARCHAR(50),
  resource_id UUID,
  details JSONB DEFAULT '{}',
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_audit_org ON audit_logs(organization_id);
CREATE INDEX idx_audit_user ON audit_logs(user_id);
CREATE INDEX idx_audit_created ON audit_logs(created_at DESC);
```

**Row-Level Security (RLS)**:
```sql
-- Enable RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Policy: users can only see projects from their organization
CREATE POLICY tenant_isolation ON projects
  FOR ALL
  USING (organization_id = current_setting('app.current_organization_id')::UUID);
```

#### **4.2 Redis** ⚡

**Uso**:

1. **Session Store**
```javascript
// Store session
await redis.setex(`session:${sessionId}`, 3600, JSON.stringify(sessionData))

// Get session
const session = JSON.parse(await redis.get(`session:${sessionId}`))
```

2. **Cache**
```javascript
// Cache project
await redis.setex(`project:${id}`, 600, JSON.stringify(project))

// Get cached
const cached = await redis.get(`project:${id}`)
if (cached) return JSON.parse(cached)
```

3. **Rate Limiting**
```javascript
const key = `ratelimit:${userId}:${endpoint}`
const requests = await redis.incr(key)
if (requests === 1) await redis.expire(key, 60)
if (requests > 100) throw new Error('Rate limit exceeded')
```

#### **4.3 Object Storage** 📦

**Estrutura de Buckets**:

```
licitia-prod/
├── uploads/
│   └── {organization_id}/
│       ├── templates/
│       │   └── {template_id}.docx
│       ├── documents/
│       │   └── {document_id}/
│       │       └── attachments/
│       └── avatars/
│           └── {user_id}.jpg
├── exports/
│   └── {organization_id}/
│       └── {document_id}/
│           ├── document.pdf
│           ├── document.docx
│           └── document.html
└── public/
    └── shared/
        └── {token}/
            └── document.pdf
```

**S3/MinIO Operations**:
```javascript
// Upload
await s3.putObject({
  Bucket: 'licitia-prod',
  Key: `uploads/${orgId}/templates/${templateId}.docx`,
  Body: fileBuffer,
  ContentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
})

// Generate pre-signed URL (expires in 1 hour)
const url = await s3.getSignedUrlPromise('getObject', {
  Bucket: 'licitia-prod',
  Key: fileKey,
  Expires: 3600
})
```

---

## 🔧 Módulo 5: Infrastructure

### 🎯 Objetivo
Observabilidade, deployment e operações.

### 🏗️ Estrutura

#### **5.1 Monitoring** 📊

**Prometheus Metrics**:
```javascript
// Custom metrics
const httpRequestDuration = new Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code']
})

const aiTokensUsed = new Counter({
  name: 'ai_tokens_total',
  help: 'Total AI tokens used',
  labelNames: ['organization_id', 'model']
})
```

**Grafana Dashboards**:
- System Health
- Business Metrics
- AI Performance
- Security

#### **5.2 Deployment** 🚀

**Docker Compose** (desenvolvimento):
```yaml
version: '3.8'

services:
  frontend:
    build: ./frontend
    ports:
      - "5173:5173"
    volumes:
      - ./frontend:/app
  
  backend:
    build: ./backend
    ports:
      - "3000:3000"
    environment:
      DATABASE_URL: postgresql://user:pass@postgres:5432/licitia
      REDIS_URL: redis://redis:6379
  
  postgres:
    image: pgvector/pgvector:pg15
    environment:
      POSTGRES_DB: licitia
      POSTGRES_USER: user
      POSTGRES_PASSWORD: pass
    volumes:
      - postgres_data:/var/lib/postgresql/data
  
  redis:
    image: redis:7-alpine
    
volumes:
  postgres_data:
```

**Kubernetes** (produção):
- Deployments para cada serviço
- HorizontalPodAutoscaler
- Ingress com TLS
- PersistentVolumes

---

## 🎯 Sumário de Tecnologias por Módulo

| Módulo | Tecnologias Principais |
|--------|----------------------|
| **Frontend** | React 18, Vite, Tailwind CSS, React Router, Zustand |
| **Backend** | Node.js/Express ou Python/FastAPI, PostgreSQL, Redis |
| **AI** | LangChain, OpenAI API, Anthropic API, pgVector |
| **Data** | PostgreSQL 15+, pgVector, Redis 7, S3/MinIO |
| **Infrastructure** | Docker, Kubernetes, Prometheus, Grafana, GitHub Actions |

---

## 📈 Roadmap de Implementação

### **Sprint 1-2: Foundation**
- [ ] Setup de repositórios
- [ ] Docker Compose
- [ ] Database schema
- [ ] Auth & multi-tenancy

### **Sprint 3-4: Core**
- [ ] CRUD de projetos
- [ ] CRUD de documentos
- [ ] Editor básico
- [ ] Templates

### **Sprint 5-6: AI**
- [ ] Agent orchestrator
- [ ] Document generation
- [ ] Chat interface
- [ ] RAG implementation

### **Sprint 7-8: Polish**
- [ ] Export multi-format
- [ ] Sharing
- [ ] Observability
- [ ] Performance optimization

---

📅 **Última atualização**: Outubro 2025  
👤 **Mantenedor**: Equipe LicitIA
