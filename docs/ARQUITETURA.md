# 🏗️ Arquitetura de Componentes - LicitIA SaaS

## Visão Geral da Arquitetura

O **LicitIA** é uma plataforma SaaS multi-tenant para gestão e geração de documentos de licitações públicas com assistência de IA. A arquitetura foi projetada para ser escalável, segura e observável.

---

## 📐 Diagrama de Arquitetura Completa

```mermaid
graph TB
    subgraph "🌐 Frontend Layer"
        UI[React/Vite Application]
        UI --> Router[React Router]
        UI --> State[Context API/State Management]
        UI --> Components[Component Library]
    end

    subgraph "🔐 API Gateway & Security"
        Gateway[API Gateway]
        Auth[Auth Service]
        RateLimit[Rate Limiter]
        
        Gateway --> Auth
        Gateway --> RateLimit
    end

    subgraph "⚙️ Backend Services"
        ProjectService[Project Service]
        DocumentService[Document Service]
        TemplateService[Template Service]
        ChatService[Chat Service]
        ShareService[Share/Export Service]
        UserService[User Management Service]
        OrgService[Organization Service]
        
        ProjectService --> Queue[Message Queue]
        DocumentService --> Queue
        ChatService --> Queue
    end

    subgraph "🤖 AI & Integration Layer"
        AgentOrchestrator[Agent Orchestrator]
        MCP1[MCP Plugin 1]
        MCP2[MCP Plugin 2]
        MCPn[MCP Plugin N...]
        
        AgentOrchestrator --> MCP1
        AgentOrchestrator --> MCP2
        AgentOrchestrator --> MCPn
        
        AIProviders[AI Providers - OpenAI/Claude/etc]
        AgentOrchestrator --> AIProviders
    end

    subgraph "💾 Data Layer"
        PostgreSQL[(PostgreSQL + pgVector)]
        Cache[(Redis Cache)]
        ObjectStorage[Object Storage - S3/MinIO]
        
        PostgreSQL --> VectorDB[Vector Embeddings]
    end

    subgraph "📊 Observability & Monitoring"
        Metrics[Prometheus/Metrics]
        Logs[Log Aggregation]
        Traces[Distributed Tracing]
        Dashboard[Grafana Dashboards]
        
        Metrics --> Dashboard
        Logs --> Dashboard
        Traces --> Dashboard
    end

    subgraph "🔒 Multi-Tenant Security"
        TenantIsolation[Tenant Isolation Layer]
        RBAC[RBAC Engine]
        Permissions[Permission Manager]
        
        TenantIsolation --> RBAC
        RBAC --> Permissions
    end

    %% Connections
    UI --> Gateway
    
    Gateway --> ProjectService
    Gateway --> DocumentService
    Gateway --> TemplateService
    Gateway --> ChatService
    Gateway --> ShareService
    Gateway --> UserService
    Gateway --> OrgService
    
    ProjectService --> PostgreSQL
    DocumentService --> PostgreSQL
    TemplateService --> PostgreSQL
    ChatService --> PostgreSQL
    UserService --> PostgreSQL
    OrgService --> PostgreSQL
    
    DocumentService --> ObjectStorage
    TemplateService --> ObjectStorage
    ShareService --> ObjectStorage
    
    ProjectService --> Cache
    DocumentService --> Cache
    TemplateService --> Cache
    
    ChatService --> AgentOrchestrator
    DocumentService --> AgentOrchestrator
    
    Auth --> TenantIsolation
    UserService --> TenantIsolation
    OrgService --> TenantIsolation
    
    ProjectService --> Metrics
    DocumentService --> Metrics
    ChatService --> Metrics
    Gateway --> Logs
    
    style UI fill:#60a5fa
    style Gateway fill:#f59e0b
    style AgentOrchestrator fill:#a78bfa
    style PostgreSQL fill:#34d399
    style Dashboard fill:#f472b6
    style TenantIsolation fill:#ef4444
```

---

## 🎨 Camadas da Arquitetura

### 1. **Frontend Layer** 🌐

#### **Tecnologia**: React 18 + Vite + Tailwind CSS

**Responsabilidades:**
- Interface de usuário responsiva e moderna
- Gerenciamento de estado local e global (Context API)
- Roteamento SPA (Single Page Application)
- Comunicação com API via REST/GraphQL

**Componentes Principais:**
- **Dashboard**: Visão geral de projetos e atividades
- **Editor**: Editor rico de documentos com IA
- **Chat**: Interface de conversação com agentes
- **Templates**: Gerenciamento de templates
- **Settings**: Configurações de usuário e organização

**Características:**
- ✅ PWA Ready
- ✅ Lazy Loading de componentes
- ✅ Code Splitting
- ✅ Optimistic UI Updates
- ✅ Real-time updates (WebSockets)

---

### 2. **API Gateway & Security** 🔐

#### **Tecnologia**: Node.js/Express ou FastAPI (Python)

**Responsabilidades:**
- Ponto único de entrada para todas as requisições
- Autenticação e autorização (JWT/OAuth2)
- Rate limiting e throttling
- Request validation
- SSL/TLS termination

**Funcionalidades:**
- **Authentication**: Login, registro, recuperação de senha
- **Authorization**: Validação de permissões RBAC
- **Multi-tenant routing**: Roteamento baseado em tenant
- **API versioning**: Suporte a múltiplas versões da API

**Segurança:**
- 🔒 JWT Tokens com refresh tokens
- 🔒 CORS configurado por tenant
- 🔒 Rate limiting por usuário/org
- 🔒 Request sanitization (XSS, SQL Injection)
- 🔒 API Key management para integrações

---

### 3. **Backend Services** ⚙️

#### **Arquitetura**: Microservices/Modular Monolith

Cada serviço é independente e pode escalar horizontalmente.

#### **Project Service** 📋
- **Função**: Gerenciamento de projetos de licitação
- **Operações**:
  - CRUD de projetos
  - Associação de usuários/organizações
  - Controle de status e workflow
  - Histórico de alterações
- **DB Tables**: `projects`, `project_members`, `project_history`

#### **Document Service** 📄
- **Função**: Gerenciamento de documentos
- **Operações**:
  - Criação/edição/versioning de documentos
  - Estruturação de seções e conteúdo
  - Templates de documentos
  - Exportação (PDF, DOCX, HTML, Excel)
- **DB Tables**: `documents`, `document_versions`, `document_sections`
- **Storage**: Object Storage para arquivos binários

#### **Template Service** 📑
- **Função**: Biblioteca de templates
- **Operações**:
  - Upload e gerenciamento de templates
  - Categorização por órgão/tipo
  - Versionamento de templates
  - Template marketplace (futuro)
- **DB Tables**: `templates`, `template_categories`, `template_versions`

#### **Chat Service** 💬
- **Função**: Comunicação com IA e histórico
- **Operações**:
  - Conversas contextuais por projeto
  - Histórico de mensagens
  - Integração com Agent Orchestrator
  - Análise de intenção
- **DB Tables**: `conversations`, `messages`, `message_context`
- **Cache**: Redis para histórico recente

#### **Share/Export Service** 🔗
- **Função**: Compartilhamento e exportação
- **Operações**:
  - Geração de links públicos/privados
  - Exportação multi-formato (PDF, DOCX, Excel, HTML)
  - Controle de acesso a compartilhamentos
  - Analytics de visualizações
- **DB Tables**: `shares`, `share_permissions`, `share_analytics`

#### **User Management Service** 👤
- **Função**: Gestão de usuários
- **Operações**:
  - CRUD de usuários
  - Perfis e preferências
  - Autenticação multi-fator (MFA)
  - Atividade e logs de usuário
- **DB Tables**: `users`, `user_profiles`, `user_sessions`, `user_activity`

#### **Organization Service** 🏢
- **Função**: Gestão multi-tenant
- **Operações**:
  - CRUD de organizações
  - Gerenciamento de membros
  - Planos e billing
  - Configurações por organização
- **DB Tables**: `organizations`, `org_members`, `org_subscriptions`, `org_settings`

---

### 4. **AI & Integration Layer** 🤖

#### **Agent Orchestrator**

**Função**: Orquestração inteligente de agentes de IA

**Tecnologia**: Python (LangChain/LlamaIndex) ou Node.js

**Responsabilidades:**
- Roteamento de solicitações para agentes apropriados
- Gerenciamento de contexto e memória
- Chain of Thought (CoT) para tarefas complexas
- Fallback entre provedores de IA

**Agentes Especializados:**

1. **Document Generation Agent** 📝
   - Geração de conteúdo de documentos
   - Seguimento de normas (Lei 14.133/2021)
   - Estruturação de seções

2. **Legal Compliance Agent** ⚖️
   - Validação de conformidade legal
   - Sugestões de melhorias
   - Referências legislativas

3. **Template Analysis Agent** 🔍
   - Análise de templates existentes
   - Extração de estruturas
   - Sugestões de templates

4. **Q&A Agent** 💡
   - Resposta a perguntas sobre licitações
   - Busca em base de conhecimento
   - RAG (Retrieval-Augmented Generation)

#### **MCP (Model Context Protocol) Plugins**

**Arquitetura Plugável**: Sistema de plugins escalável

**Exemplos de MCPs:**
- **MCP-Search**: Busca em documentos e legislação
- **MCP-DB-Query**: Queries inteligentes ao banco
- **MCP-File-Handler**: Manipulação de arquivos
- **MCP-API-Integration**: Integrações externas (APIs de órgãos)
- **MCP-Analytics**: Análises e estatísticas
- **MCP-Notification**: Notificações e alertas

**Registro de Plugins:**
```json
{
  "plugin_name": "MCP-Search",
  "version": "1.0.0",
  "capabilities": ["semantic_search", "full_text_search"],
  "endpoints": ["/search", "/index"],
  "authentication": "api_key"
}
```

#### **AI Providers**
- OpenAI (GPT-4, GPT-4-Turbo)
- Anthropic (Claude 3 Opus/Sonnet)
- Google (Gemini)
- Local Models (LLaMA 3, Mistral)

**Estratégia de Failover:**
```
Primary: OpenAI GPT-4
↓ (se falhar)
Secondary: Claude 3
↓ (se falhar)
Tertiary: Gemini
↓ (se falhar)
Fallback: Local Model
```

---

### 5. **Data Layer** 💾

#### **PostgreSQL + pgVector**

**Função**: Banco de dados principal com suporte a vetores

**Características:**
- Armazenamento relacional tradicional
- Embeddings vetoriais (pgVector) para busca semântica
- JSONB para dados flexíveis
- Full-text search nativo
- Row-level security para multi-tenancy

**Schema Design Principles:**
- Soft deletes (deleted_at)
- Audit fields (created_at, updated_at, created_by, updated_by)
- Tenant isolation (organization_id em todas as tabelas)
- Indexação estratégica

**Tabelas Principais:**

```sql
-- Multi-tenancy
organizations (id, name, slug, plan, settings, created_at)
users (id, email, name, organization_id, role, created_at)

-- Core Domain
projects (id, organization_id, name, description, status, created_by)
documents (id, project_id, name, content, version, created_by)
templates (id, organization_id, name, category, content, is_public)

-- AI & Context
conversations (id, project_id, user_id, context, created_at)
messages (id, conversation_id, role, content, created_at)
embeddings (id, entity_type, entity_id, vector, metadata)

-- Sharing & Permissions
shares (id, resource_type, resource_id, token, expires_at)
permissions (user_id, resource_type, resource_id, actions)
```

#### **Redis Cache**

**Função**: Cache distribuído e session store

**Uso:**
- Session management
- Cache de queries frequentes
- Rate limiting counters
- Real-time presence
- Message queue (secundário)

#### **Object Storage (S3/MinIO)**

**Função**: Armazenamento de arquivos

**Estrutura:**
```
bucket: licitia-prod
├── uploads/
│   ├── {org_id}/
│   │   ├── templates/
│   │   ├── documents/
│   │   └── exports/
└── public/
    └── shared/
```

**Características:**
- Versionamento de objetos
- Lifecycle policies
- Pre-signed URLs para downloads
- CDN integration

---

### 6. **Observability & Monitoring** 📊

#### **Stack de Observabilidade**

**Métricas (Prometheus)**
- Request rate, latency, errors (RED metrics)
- Resource usage (CPU, Memory, Disk)
- Business metrics (projetos criados, documentos gerados)
- AI metrics (tokens used, response time)

**Logs (ELK/Loki)**
- Structured logging (JSON)
- Log levels adequados
- Request/response logging
- Error tracking com stack traces

**Tracing (Jaeger/Tempo)**
- Distributed tracing entre serviços
- Performance bottleneck identification
- Latency analysis

**Dashboards (Grafana)**

1. **System Health Dashboard**
   - Service uptime
   - Error rates
   - Response times
   - Resource usage

2. **Business Metrics Dashboard**
   - DAU/MAU (Daily/Monthly Active Users)
   - Projetos criados por período
   - Documentos gerados
   - AI interactions

3. **AI Performance Dashboard**
   - Tokens consumed
   - AI provider distribution
   - Response quality scores
   - Cost per request

4. **Security Dashboard**
   - Failed login attempts
   - Rate limit hits
   - Suspicious activities
   - Audit trail

---

### 7. **Multi-Tenant Security** 🔒

#### **Tenant Isolation Layer**

**Estratégia**: Row-Level Security (RLS) + Application-Level

**Implementação:**

1. **Database Level**
   - Todas as tabelas têm `organization_id`
   - PostgreSQL RLS policies
   - Queries sempre filtradas por tenant

2. **Application Level**
   - Middleware de tenant identification
   - Context propagation através dos serviços
   - Validação em cada operação

3. **API Level**
   - JWT contém `organization_id`
   - Validação em cada request
   - Logs com tenant_id

#### **RBAC Engine (Role-Based Access Control)**

**Roles Pré-definidos:**

| Role | Descrição | Permissões |
|------|-----------|------------|
| **Owner** | Proprietário da org | Todas |
| **Admin** | Administrador | Gerenciar projetos, usuários, templates |
| **Editor** | Editor | Criar/editar projetos e documentos |
| **Viewer** | Visualizador | Apenas visualizar |
| **Guest** | Convidado | Acesso limitado a recursos compartilhados |

**Permission Model:**

```json
{
  "role": "editor",
  "permissions": {
    "projects": ["create", "read", "update", "list"],
    "documents": ["create", "read", "update", "delete", "export"],
    "templates": ["read", "list", "use"],
    "chat": ["read", "write"],
    "share": ["create", "read"]
  }
}
```

**Resource-Level Permissions:**
- Projeto pode ter permissões específicas por usuário
- Documentos podem ser compartilhados com permissões granulares
- Templates podem ser privados ou públicos

#### **Security Best Practices**

✅ **Autenticação**
- JWT com refresh tokens
- MFA opcional
- OAuth2/SAML para enterprise

✅ **Autorização**
- RBAC + ABAC (Attribute-Based)
- Least privilege principle
- Permission caching

✅ **Data Protection**
- Encryption at rest (database)
- Encryption in transit (TLS 1.3)
- Sensitive data masking em logs

✅ **Audit Trail**
- Log de todas as operações críticas
- Quem, o quê, quando, onde
- Imutável e tamper-proof

✅ **Compliance**
- LGPD compliance
- Data residency
- Right to be forgotten
- Data export

---

## 🔄 Fluxos Principais

### Fluxo 1: Criar Projeto e Documento com IA

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Gateway
    participant ProjectService
    participant DocumentService
    participant AgentOrchestrator
    participant AI
    participant Database

    User->>Frontend: Criar novo projeto
    Frontend->>Gateway: POST /api/projects
    Gateway->>ProjectService: Create project
    ProjectService->>Database: Insert project
    Database-->>ProjectService: Project created
    ProjectService-->>Gateway: Project data
    Gateway-->>Frontend: 201 Created
    
    User->>Frontend: Criar documento
    Frontend->>Gateway: POST /api/documents
    Gateway->>DocumentService: Create document
    DocumentService->>Database: Insert document
    
    User->>Frontend: "Gerar seção com IA"
    Frontend->>Gateway: POST /api/chat/generate
    Gateway->>AgentOrchestrator: Generate content
    AgentOrchestrator->>AI: GPT-4 request
    AI-->>AgentOrchestrator: Generated content
    AgentOrchestrator->>Database: Save to document
    Database-->>AgentOrchestrator: Saved
    AgentOrchestrator-->>Gateway: Content
    Gateway-->>Frontend: Generated content
    Frontend-->>User: Display content
```

### Fluxo 2: Compartilhamento e Exportação

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Gateway
    participant ShareService
    participant DocumentService
    participant ObjectStorage
    participant EmailService

    User->>Frontend: Compartilhar documento
    Frontend->>Gateway: POST /api/shares
    Gateway->>ShareService: Create share link
    ShareService->>Database: Generate token
    ShareService-->>Gateway: Share URL
    Gateway-->>Frontend: Share created
    
    User->>Frontend: Exportar para PDF
    Frontend->>Gateway: POST /api/exports
    Gateway->>DocumentService: Export document
    DocumentService->>DocumentService: Generate PDF
    DocumentService->>ObjectStorage: Upload PDF
    DocumentService-->>Gateway: Download URL
    Gateway-->>Frontend: PDF ready
    Frontend-->>User: Download PDF
    
    opt Notificação
        ShareService->>EmailService: Send notification
        EmailService-->>User: Email sent
    end
```

---

## 🚀 Escalabilidade e Performance

### Estratégias de Escalabilidade

1. **Horizontal Scaling**
   - Stateless services
   - Load balancing (Round-robin, Least connections)
   - Auto-scaling baseado em métricas

2. **Caching Strategy**
   - Cache de queries frequentes (Redis)
   - CDN para assets estáticos
   - Browser caching com ETags
   - Application-level caching

3. **Database Optimization**
   - Connection pooling
   - Read replicas para queries pesadas
   - Partitioning por organization_id
   - Indexação estratégica

4. **Async Processing**
   - Message queues para tarefas pesadas
   - Background jobs (exports, AI processing)
   - Webhook callbacks

5. **CDN & Edge Computing**
   - Frontend assets via CDN
   - Edge functions para auth
   - Geo-distribution

---

## 💰 Estimativa de Custos (Ordem de Grandeza)

### Setup Inicial - Small Scale (até 100 organizações)

| Recurso | Especificação | Custo Mensal (USD) |
|---------|---------------|-------------------|
| **Compute** | 3x VMs (4 vCPU, 16GB) | $300 |
| **Database** | PostgreSQL (100GB) | $100 |
| **Cache** | Redis (8GB) | $50 |
| **Storage** | S3 (500GB + transfer) | $30 |
| **AI APIs** | OpenAI (100k requests) | $500 |
| **Monitoring** | Observability stack | $100 |
| **CDN** | CloudFront/Cloudflare | $50 |
| **Total** | | **~$1,130/mês** |

### Scale - Medium (1000 orgs, 10k users)

Estimativa: **$5,000 - $8,000/mês**

---

## 📚 Tecnologias Recomendadas

### Frontend
- **Framework**: React 18 + Vite ✅
- **Styling**: Tailwind CSS ✅
- **State**: Zustand ou Redux Toolkit
- **Forms**: React Hook Form + Zod
- **HTTP**: Axios ou TanStack Query
- **WebSockets**: Socket.io-client
- **Rich Text**: TipTap ou Slate.js

### Backend
- **Runtime**: Node.js (Express/Fastify) ou Python (FastAPI)
- **ORM**: Prisma (Node) ou SQLAlchemy (Python)
- **Validation**: Zod (Node) ou Pydantic (Python)
- **Queue**: BullMQ (Node) ou Celery (Python)
- **AI**: LangChain, LlamaIndex

### Infrastructure
- **Container**: Docker + Docker Compose
- **Orchestration**: Kubernetes (produção) ou Docker Swarm
- **CI/CD**: GitHub Actions, GitLab CI
- **IaC**: Terraform ou Pulumi
- **Cloud**: AWS, GCP ou Azure

### Database & Cache
- **Primary DB**: PostgreSQL 15+ com pgVector ✅
- **Cache**: Redis 7+
- **Search**: PostgreSQL Full-Text ou Elasticsearch

### Observability
- **Metrics**: Prometheus + Grafana
- **Logs**: Loki ou ELK Stack
- **Tracing**: Jaeger ou Tempo
- **APM**: Sentry, New Relic

---

## 🎯 Próximos Passos de Implementação

### Fase 1: Foundation (Mês 1-2)
- [ ] Setup de infraestrutura base
- [ ] Autenticação e multi-tenancy
- [ ] CRUD de organizações e usuários
- [ ] CRUD de projetos

### Fase 2: Core Features (Mês 3-4)
- [ ] Editor de documentos
- [ ] Sistema de templates
- [ ] Integração básica com IA
- [ ] Sistema de compartilhamento

### Fase 3: AI & Advanced (Mês 5-6)
- [ ] Agent Orchestrator completo
- [ ] MCPs plugáveis
- [ ] RAG com pgVector
- [ ] Exportação multi-formato

### Fase 4: Scale & Polish (Mês 7-8)
- [ ] Observability completa
- [ ] Performance optimization
- [ ] Testes automatizados
- [ ] Documentação completa

---

## 📞 Considerações Finais

Esta arquitetura foi desenhada para:

✅ **Escalabilidade**: Crescer de 10 a 10.000+ usuários  
✅ **Segurança**: Multi-tenant com isolamento completo  
✅ **Flexibilidade**: MCPs plugáveis e extensíveis  
✅ **Observabilidade**: Métricas, logs e traces completos  
✅ **Cost-Effective**: Otimizado para custos iniciais baixos  
✅ **Developer Experience**: Stack moderna e documentada  

**A arquitetura é um ponto de partida sólido para um SaaS de licitações com IA.**

---

📅 **Última atualização**: Outubro 2025  
👤 **Mantenedor**: Equipe LicitIA
