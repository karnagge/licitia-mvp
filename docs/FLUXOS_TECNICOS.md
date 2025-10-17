# 🔄 Fluxos e Casos de Uso Técnicos - LicitIA

Este documento detalha os principais fluxos de dados e casos de uso técnicos da plataforma.

---

## 📋 Índice

1. [Fluxos de Autenticação](#-fluxos-de-autenticação)
2. [Fluxos de Projeto e Documentos](#-fluxos-de-projeto-e-documentos)
3. [Fluxos de IA](#-fluxos-de-ia)
4. [Fluxos de Compartilhamento](#-fluxos-de-compartilhamento)
5. [Fluxos de Dados em Tempo Real](#-fluxos-de-dados-em-tempo-real)

---

## 🔐 Fluxos de Autenticação

### Fluxo 1: Login com JWT

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Gateway
    participant AuthService
    participant Database
    participant Redis

    User->>Frontend: Insere email e senha
    Frontend->>Gateway: POST /auth/login
    Gateway->>AuthService: Authenticate
    AuthService->>Database: SELECT user WHERE email
    Database-->>AuthService: User data
    
    alt Senha incorreta
        AuthService-->>Gateway: 401 Unauthorized
        Gateway-->>Frontend: Erro
        Frontend-->>User: "Credenciais inválidas"
    else Senha correta
        AuthService->>AuthService: Gerar JWT access token
        AuthService->>AuthService: Gerar refresh token
        AuthService->>Redis: Salvar refresh token
        AuthService->>Database: UPDATE last_login_at
        AuthService-->>Gateway: tokens + user data
        Gateway-->>Frontend: 200 OK
        Frontend->>Frontend: Salvar tokens no localStorage
        Frontend->>Frontend: Redirecionar para dashboard
        Frontend-->>User: Dashboard
    end
```

**Detalhes Técnicos**:

**Access Token (JWT)**:
```json
{
  "userId": "uuid",
  "organizationId": "uuid",
  "role": "admin",
  "email": "user@example.com",
  "exp": 1234567890,  // 15 minutos
  "iat": 1234567890
}
```

**Refresh Token**:
- Armazenado no Redis com TTL de 7 dias
- Usado para obter novo access token
- Invalida no logout

**Código de Exemplo** (Backend):
```javascript
// authService.js
async login(email, password) {
  // 1. Buscar usuário
  const user = await User.findOne({ email })
  if (!user) throw new UnauthorizedError('Invalid credentials')
  
  // 2. Verificar senha
  const isValid = await bcrypt.compare(password, user.password_hash)
  if (!isValid) throw new UnauthorizedError('Invalid credentials')
  
  // 3. Gerar tokens
  const accessToken = jwt.sign(
    { 
      userId: user.id, 
      organizationId: user.organization_id,
      role: user.role 
    },
    JWT_SECRET,
    { expiresIn: '15m' }
  )
  
  const refreshToken = crypto.randomBytes(32).toString('hex')
  
  // 4. Salvar refresh token
  await redis.setex(
    `refresh:${user.id}:${refreshToken}`,
    7 * 24 * 60 * 60, // 7 dias
    JSON.stringify({ userId: user.id })
  )
  
  // 5. Atualizar last login
  await user.update({ last_login_at: new Date() })
  
  return { accessToken, refreshToken, user }
}
```

---

### Fluxo 2: Refresh Token

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Gateway
    participant AuthService
    participant Redis

    Note over Frontend: Access token expirou
    
    Frontend->>Gateway: POST /auth/refresh
    Note over Gateway: Authorization: Bearer {refreshToken}
    
    Gateway->>AuthService: Validate refresh token
    AuthService->>Redis: GET refresh:{userId}:{token}
    
    alt Token inválido/expirado
        Redis-->>AuthService: null
        AuthService-->>Gateway: 401 Unauthorized
        Gateway-->>Frontend: 401
        Frontend->>Frontend: Limpar tokens
        Frontend->>Frontend: Redirecionar para login
        Frontend-->>User: Tela de login
    else Token válido
        Redis-->>AuthService: User data
        AuthService->>AuthService: Gerar novo access token
        AuthService->>AuthService: Gerar novo refresh token
        AuthService->>Redis: DELETE token antigo
        AuthService->>Redis: SETEX novo token
        AuthService-->>Gateway: Novos tokens
        Gateway-->>Frontend: 200 OK + tokens
        Frontend->>Frontend: Atualizar tokens
        Frontend->>Frontend: Retentar requisição original
        Frontend-->>User: Continuar navegação
    end
```

---

### Fluxo 3: Multi-Tenancy e Tenant Isolation

```mermaid
sequenceDiagram
    participant Frontend
    participant Gateway
    participant Middleware
    participant Service
    participant Database

    Frontend->>Gateway: GET /projects
    Note over Gateway: Authorization: Bearer {JWT}
    
    Gateway->>Middleware: Auth Middleware
    Middleware->>Middleware: Decodificar JWT
    Middleware->>Middleware: Extrair organizationId
    Middleware->>Middleware: Injetar em req.context
    
    Gateway->>Middleware: Tenant Middleware
    Middleware->>Database: SET app.current_organization_id
    Note over Database: PostgreSQL RLS ativado
    
    Gateway->>Service: GET projects
    Service->>Database: SELECT * FROM projects
    Note over Database: WHERE organization_id = current_setting('app.current_organization_id')
    
    Database-->>Service: Projetos filtrados
    Service-->>Gateway: Lista de projetos
    Gateway-->>Frontend: 200 OK + projects
```

**Implementação RLS (PostgreSQL)**:
```sql
-- Habilitar RLS
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

-- Criar policy
CREATE POLICY tenant_isolation ON projects
  FOR ALL
  USING (organization_id = current_setting('app.current_organization_id')::UUID);

-- Aplicar a TODAS as tabelas multi-tenant
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON documents
  FOR ALL
  USING (
    organization_id = current_setting('app.current_organization_id')::UUID
    OR 
    project_id IN (
      SELECT id FROM projects 
      WHERE organization_id = current_setting('app.current_organization_id')::UUID
    )
  );
```

---

## 📋 Fluxos de Projeto e Documentos

### Fluxo 4: Criar Projeto e Primeiro Documento

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Gateway
    participant ProjectService
    participant DocumentService
    participant TemplateService
    participant Database
    participant AuditLog

    User->>Frontend: Preenche formulário de projeto
    User->>Frontend: Clica "Criar Projeto"
    
    Frontend->>Gateway: POST /api/projects
    Note over Frontend,Gateway: { name, organ, modality, deadline }
    
    Gateway->>ProjectService: createProject(data)
    ProjectService->>Database: BEGIN TRANSACTION
    
    ProjectService->>Database: INSERT INTO projects
    Database-->>ProjectService: project_id
    
    ProjectService->>Database: INSERT INTO project_members
    Note over Database: Adicionar criador como owner
    
    ProjectService->>AuditLog: Log: project_created
    
    ProjectService->>Database: COMMIT
    
    ProjectService-->>Gateway: Project data
    Gateway-->>Frontend: 201 Created + project
    
    Frontend->>Frontend: Redirecionar para /projeto/{id}
    Frontend-->>User: Exibir detalhes do projeto
    
    User->>Frontend: Clica "Criar Documento"
    Frontend->>Frontend: Modal de seleção de template
    User->>Frontend: Seleciona template
    
    Frontend->>Gateway: POST /api/documents
    Note over Frontend,Gateway: { projectId, name, templateId }
    
    Gateway->>DocumentService: createDocument(data)
    DocumentService->>TemplateService: getTemplate(templateId)
    TemplateService-->>DocumentService: Template structure
    
    DocumentService->>DocumentService: Clone template structure
    DocumentService->>Database: INSERT INTO documents
    Database-->>DocumentService: document_id
    
    DocumentService->>AuditLog: Log: document_created
    DocumentService-->>Gateway: Document data
    Gateway-->>Frontend: 201 Created + document
    
    Frontend->>Frontend: Redirecionar para /editor/{projectId}/{docId}
    Frontend-->>User: Abrir editor
```

---

### Fluxo 5: Edição Colaborativa com Auto-Save

```mermaid
sequenceDiagram
    actor User1
    actor User2
    participant Frontend1
    participant Frontend2
    participant Gateway
    participant DocumentService
    participant Database
    participant WebSocket

    User1->>Frontend1: Abre documento
    Frontend1->>Gateway: GET /api/documents/{id}
    Gateway->>DocumentService: getDocument(id)
    DocumentService->>Database: SELECT * FROM documents WHERE id
    
    alt Documento está locked
        Database-->>DocumentService: locked_by = user_id_2
        DocumentService-->>Gateway: 423 Locked
        Gateway-->>Frontend1: Documento em uso por User2
        Frontend1-->>User1: Modo somente leitura
    else Documento disponível
        Database-->>DocumentService: Document data
        DocumentService->>Database: UPDATE locked_by, locked_at
        DocumentService-->>Gateway: Document + lock
        Gateway-->>Frontend1: 200 OK
        Frontend1->>WebSocket: Subscribe: document:{id}
        Frontend1-->>User1: Modo edição
    end
    
    loop Auto-save a cada 30 segundos
        User1->>Frontend1: Edita conteúdo
        Frontend1->>Frontend1: Debounce 30s
        Frontend1->>Gateway: PATCH /api/documents/{id}
        Gateway->>DocumentService: updateContent(id, content)
        DocumentService->>Database: UPDATE documents SET content
        DocumentService->>WebSocket: Broadcast: document_updated
        DocumentService-->>Gateway: 200 OK
        Gateway-->>Frontend1: Salvo
        
        WebSocket-->>Frontend2: document_updated event
        Frontend2->>Frontend2: Exibir "Documento atualizado"
    end
    
    User1->>Frontend1: Fecha editor
    Frontend1->>Gateway: POST /api/documents/{id}/unlock
    Gateway->>DocumentService: unlockDocument(id)
    DocumentService->>Database: UPDATE locked_by = NULL
    DocumentService->>WebSocket: Broadcast: document_unlocked
    DocumentService-->>Gateway: 200 OK
    
    WebSocket-->>Frontend2: document_unlocked event
    Frontend2->>Frontend2: Documento disponível
```

**Código Frontend** (Auto-save):
```javascript
// useAutoSave.js
import { useEffect, useRef } from 'react'
import { debounce } from 'lodash'

export function useAutoSave(documentId, content, onSave) {
  const debouncedSave = useRef(
    debounce(async (id, content) => {
      try {
        await onSave(id, content)
        console.log('✅ Auto-saved')
      } catch (error) {
        console.error('❌ Auto-save failed', error)
      }
    }, 30000) // 30 segundos
  ).current
  
  useEffect(() => {
    if (content) {
      debouncedSave(documentId, content)
    }
  }, [content, documentId])
  
  useEffect(() => {
    return () => debouncedSave.cancel()
  }, [])
}

// Editor.jsx
function Editor() {
  const { documentId } = useParams()
  const [content, setContent] = useState('')
  
  const handleSave = async (id, content) => {
    await documentService.update(id, { content })
  }
  
  useAutoSave(documentId, content, handleSave)
  
  return <EditorContent value={content} onChange={setContent} />
}
```

---

## 🤖 Fluxos de IA

### Fluxo 6: Geração de Conteúdo com IA

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Gateway
    participant DocumentService
    participant AgentOrchestrator
    participant ContextBuilder
    participant VectorDB
    participant AIProvider
    participant Database
    participant Queue

    User->>Frontend: Seleciona seção
    User->>Frontend: Clica "Gerar com IA"
    Frontend->>Frontend: Modal com prompt
    User->>Frontend: Escreve prompt customizado
    User->>Frontend: Clica "Gerar"
    
    Frontend->>Gateway: POST /api/ai/generate
    Note over Frontend,Gateway: { documentId, sectionId, prompt, context }
    
    Gateway->>DocumentService: getDocumentContext(documentId)
    DocumentService->>Database: SELECT document + project
    Database-->>DocumentService: Full context
    
    Gateway->>AgentOrchestrator: generateContent(request)
    
    AgentOrchestrator->>ContextBuilder: buildContext(projectId)
    ContextBuilder->>Database: Get project details
    ContextBuilder->>VectorDB: Semantic search
    Note over VectorDB: Busca documentos similares<br/>e legislação relevante
    VectorDB-->>ContextBuilder: Relevant documents
    ContextBuilder-->>AgentOrchestrator: Context object
    
    AgentOrchestrator->>AgentOrchestrator: Select agent: DocumentGenerator
    AgentOrchestrator->>AgentOrchestrator: Build prompt with context
    
    AgentOrchestrator->>AIProvider: Chat completion (streaming)
    Note over AIProvider: OpenAI GPT-4 Turbo
    
    loop Streaming response
        AIProvider-->>AgentOrchestrator: Token chunk
        AgentOrchestrator-->>Gateway: SSE event
        Gateway-->>Frontend: Stream chunk
        Frontend->>Frontend: Append to UI
        Frontend-->>User: Ver texto sendo gerado
    end
    
    AIProvider-->>AgentOrchestrator: Complete response
    
    AgentOrchestrator->>Queue: Enqueue: save_generation
    AgentOrchestrator->>Database: Log AI usage
    AgentOrchestrator-->>Gateway: Generation complete
    Gateway-->>Frontend: 200 OK
    
    Frontend->>Frontend: Exibir botões: Aceitar/Rejeitar
    User->>Frontend: Clica "Aceitar"
    
    Frontend->>Gateway: POST /api/documents/{id}/sections/{sectionId}
    Gateway->>DocumentService: updateSection(data)
    DocumentService->>Database: UPDATE document
    DocumentService->>Database: INSERT INTO document_versions
    DocumentService-->>Gateway: 200 OK
    Gateway-->>Frontend: Salvo
    Frontend-->>User: Conteúdo inserido
```

**Prompt Engineering** (Backend):
```javascript
// agentOrchestrator.js
function buildGenerationPrompt(request, context) {
  return `
Você é um especialista em documentação de licitações públicas brasileiras.

CONTEXTO DO PROJETO:
- Órgão: ${context.project.organ}
- Modalidade: ${context.project.modality}
- Objeto: ${context.project.description}
- Prazo: ${context.project.deadline}

DOCUMENTO ATUAL:
- Nome: ${context.document.name}
- Seção: ${request.sectionName}

TEMPLATES DE REFERÊNCIA:
${context.templates.map(t => `- ${t.name}: ${t.excerpt}`).join('\n')}

LEGISLAÇÃO RELEVANTE:
${context.legislation.map(l => `- ${l.article}: ${l.summary}`).join('\n')}

DOCUMENTOS SIMILARES (RAG):
${context.similarDocs.map(d => d.excerpt).join('\n\n')}

TAREFA:
Gere o conteúdo completo para a seção "${request.sectionName}" do documento.

REQUISITOS:
1. Seguir estritamente a Lei 14.133/2021
2. Usar linguagem formal e técnica
3. Estruturar em parágrafos claros
4. Incluir referências legais onde aplicável
5. Ser específico e objetivo
6. Incluir numeração adequada

PROMPT DO USUÁRIO:
${request.userPrompt}

Gere o conteúdo agora:
`
}
```

**SSE (Server-Sent Events)** para streaming:
```javascript
// Backend
app.post('/api/ai/generate', async (req, res) => {
  res.setHeader('Content-Type', 'text/event-stream')
  res.setHeader('Cache-Control', 'no-cache')
  res.setHeader('Connection', 'keep-alive')
  
  const stream = await aiOrchestrator.generateStream(req.body)
  
  for await (const chunk of stream) {
    res.write(`data: ${JSON.stringify({ content: chunk })}\n\n`)
  }
  
  res.write('data: [DONE]\n\n')
  res.end()
})

// Frontend
const eventSource = new EventSource('/api/ai/generate')

eventSource.onmessage = (event) => {
  const data = JSON.parse(event.data)
  
  if (data === '[DONE]') {
    eventSource.close()
    setGenerating(false)
  } else {
    setContent(prev => prev + data.content)
  }
}
```

---

### Fluxo 7: RAG (Retrieval-Augmented Generation)

```mermaid
graph TD
    Start[Pergunta do Usuário] --> Embedding[Gerar Embedding]
    
    Embedding --> VectorSearch[Busca Vetorial]
    
    VectorSearch --> DB1[(Documents<br/>Vetores)]
    VectorSearch --> DB2[(Legislation<br/>Vetores)]
    VectorSearch --> DB3[(Templates<br/>Vetores)]
    
    DB1 --> Results1[Top 5 Docs Relevantes]
    DB2 --> Results2[Top 3 Leis Relevantes]
    DB3 --> Results3[Top 2 Templates]
    
    Results1 --> Combine[Combinar Contextos]
    Results2 --> Combine
    Results3 --> Combine
    
    Combine --> Rerank[Reranking por Relevância]
    Rerank --> Context[Contexto Final - Top 10]
    
    Context --> LLM[LLM com Contexto]
    Start --> LLM
    
    LLM --> Response[Resposta Fundamentada]
    Response --> Citations[+ Citações das Fontes]
    
    style Start fill:#60a5fa
    style Embedding fill:#a78bfa
    style VectorSearch fill:#a78bfa
    style LLM fill:#f472b6
    style Response fill:#34d399
```

**Implementação**:
```javascript
// ragService.js
class RAGService {
  async query(question, projectId) {
    // 1. Gerar embedding da pergunta
    const questionEmbedding = await this.generateEmbedding(question)
    
    // 2. Buscar documentos relevantes (vector similarity)
    const documents = await this.vectorSearch({
      embedding: questionEmbedding,
      filters: { 
        entity_type: 'document',
        'metadata->project_id': projectId 
      },
      limit: 5,
      threshold: 0.7 // Similaridade mínima
    })
    
    // 3. Buscar legislação relevante
    const legislation = await this.vectorSearch({
      embedding: questionEmbedding,
      filters: { entity_type: 'legislation' },
      limit: 3,
      threshold: 0.8
    })
    
    // 4. Buscar templates similares
    const templates = await this.vectorSearch({
      embedding: questionEmbedding,
      filters: { entity_type: 'template' },
      limit: 2,
      threshold: 0.75
    })
    
    // 5. Combinar e reranking
    const allResults = [...documents, ...legislation, ...templates]
    const reranked = await this.rerank(question, allResults)
    const topK = reranked.slice(0, 10)
    
    // 6. Construir contexto
    const context = topK.map(r => ({
      content: r.content,
      source: r.metadata.source,
      relevance: r.score
    }))
    
    // 7. Gerar resposta com LLM
    const response = await this.llm.chat({
      messages: [
        { 
          role: 'system', 
          content: this.buildSystemPrompt(context) 
        },
        { 
          role: 'user', 
          content: question 
        }
      ],
      temperature: 0.3 // Mais factual
    })
    
    return {
      answer: response.content,
      sources: topK.map(r => ({
        id: r.entity_id,
        title: r.metadata.title,
        excerpt: r.content.substring(0, 200),
        relevance: r.score
      }))
    }
  }
  
  async vectorSearch({ embedding, filters, limit, threshold }) {
    // PostgreSQL pgVector
    const query = `
      SELECT 
        entity_id,
        entity_type,
        content,
        metadata,
        1 - (embedding <=> $1) AS similarity
      FROM embeddings
      WHERE 
        entity_type = $2
        AND (1 - (embedding <=> $1)) > $3
      ORDER BY embedding <=> $1
      LIMIT $4
    `
    
    return await db.query(query, [
      JSON.stringify(embedding),
      filters.entity_type,
      threshold,
      limit
    ])
  }
  
  buildSystemPrompt(context) {
    return `
Você é um assistente especializado em licitações públicas brasileiras.

CONTEXTO RELEVANTE:
${context.map((c, i) => `
[${i + 1}] ${c.source}
${c.content}
`).join('\n')}

INSTRUÇÕES:
- Responda baseado APENAS no contexto fornecido
- Se não souber, diga "Não encontrei informação sobre isso"
- Cite as fontes usando [1], [2], etc
- Seja preciso e objetivo
- Use linguagem técnica apropriada
`
  }
}
```

---

## 🔗 Fluxos de Compartilhamento

### Fluxo 8: Compartilhar Documento

```mermaid
sequenceDiagram
    actor Owner
    actor Recipient
    participant Frontend
    participant Gateway
    participant ShareService
    participant DocumentService
    participant Storage
    participant EmailService
    participant Database

    Owner->>Frontend: Abre documento
    Owner->>Frontend: Clica "Compartilhar"
    Frontend->>Frontend: Modal de compartilhamento
    
    Owner->>Frontend: Configura opções
    Note over Frontend: - Tipo: público/privado<br/>- Senha: opcional<br/>- Expira em: 7 dias<br/>- Formato: PDF
    
    Owner->>Frontend: Clica "Gerar Link"
    
    Frontend->>Gateway: POST /api/shares
    Note over Frontend,Gateway: { resourceType, resourceId, options }
    
    Gateway->>ShareService: createShare(data)
    ShareService->>ShareService: Gerar token único
    ShareService->>ShareService: Hash da senha (se houver)
    
    ShareService->>Database: INSERT INTO shares
    Database-->>ShareService: share_id
    
    alt Exportar documento
        ShareService->>DocumentService: exportDocument(id, 'pdf')
        DocumentService->>DocumentService: Generate PDF
        DocumentService->>Storage: Upload to S3
        Storage-->>DocumentService: file_url
        DocumentService-->>ShareService: PDF URL
    end
    
    ShareService->>Database: UPDATE shares SET file_url
    ShareService-->>Gateway: Share data + link
    Gateway-->>Frontend: 201 Created
    
    Frontend->>Frontend: Exibir link
    Note over Frontend: https://licitia.com/s/{token}
    
    Owner->>Frontend: Copia link
    Owner->>Frontend: (Opcional) Envia por email
    
    opt Enviar por email
        Frontend->>Gateway: POST /api/shares/{id}/send-email
        Gateway->>EmailService: sendShareNotification
        EmailService-->>Recipient: Email com link
    end
    
    Frontend-->>Owner: Link copiado
    
    Note over Recipient: Recebe link
    
    Recipient->>Frontend: Acessa link
    Frontend->>Gateway: GET /api/shares/{token}
    Gateway->>ShareService: getShareByToken(token)
    ShareService->>Database: SELECT * FROM shares WHERE token
    
    alt Token inválido/expirado
        Database-->>ShareService: null
        ShareService-->>Gateway: 404 Not Found
        Gateway-->>Frontend: Erro
        Frontend-->>Recipient: Link inválido
    else Token válido
        Database-->>ShareService: Share data
        
        alt Requer senha
            ShareService-->>Gateway: 200 OK (requer senha)
            Gateway-->>Frontend: Password required
            Frontend-->>Recipient: Modal de senha
            Recipient->>Frontend: Insere senha
            Frontend->>Gateway: POST /api/shares/{token}/verify
            Gateway->>ShareService: verifyPassword
            
            alt Senha incorreta
                ShareService-->>Gateway: 401
                Frontend-->>Recipient: Senha incorreta
            end
        end
        
        ShareService->>Database: INSERT INTO share_accesses
        ShareService->>Database: UPDATE access_count
        ShareService-->>Gateway: File URL
        Gateway-->>Frontend: 200 OK + file
        Frontend->>Frontend: Renderizar ou download
        Frontend-->>Recipient: Documento
    end
```

---

### Fluxo 9: Exportação Multi-Formato

```mermaid
graph TD
    Start[Usuário solicita exportação] --> Select[Seleciona formato]
    
    Select --> PDF[PDF]
    Select --> DOCX[Word DOCX]
    Select --> HTML[HTML]
    Select --> XLSX[Excel]
    
    PDF --> Queue[Enfileirar Job]
    DOCX --> Queue
    HTML --> Queue
    XLSX --> Queue
    
    Queue --> Worker[Background Worker]
    
    Worker --> GetDoc[Buscar documento]
    GetDoc --> Transform[Transformar conteúdo]
    
    Transform --> PDFGen[Puppeteer - HTML to PDF]
    Transform --> DOCXGen[docx library]
    Transform --> HTMLGen[Template Engine]
    Transform --> XLSXGen[ExcelJS]
    
    PDFGen --> S3[Upload para S3]
    DOCXGen --> S3
    HTMLGen --> S3
    XLSXGen --> S3
    
    S3 --> URL[Gerar Pre-signed URL]
    URL --> Notify[Notificar usuário]
    
    Notify --> Email[Email]
    Notify --> WebSocket[WebSocket]
    Notify --> InApp[In-app notification]
    
    Email --> Done[Usuário baixa arquivo]
    WebSocket --> Done
    InApp --> Done
    
    style Start fill:#60a5fa
    style Queue fill:#fbbf24
    style Worker fill:#a78bfa
    style S3 fill:#34d399
    style Done fill:#34d399
```

**Implementação de Export Job**:
```javascript
// jobs/exportJob.js
import { Queue, Worker } from 'bullmq'
import puppeteer from 'puppeteer'
import { Document, Packer, Paragraph } from 'docx'
import ExcelJS from 'exceljs'

export const exportQueue = new Queue('export', { 
  connection: redis 
})

// Worker
export const exportWorker = new Worker('export', async (job) => {
  const { documentId, format, userId, options } = job.data
  
  // 1. Buscar documento
  const document = await DocumentService.get(documentId)
  
  let fileBuffer, filename
  
  // 2. Gerar arquivo baseado no formato
  switch (format) {
    case 'pdf':
      fileBuffer = await generatePDF(document, options)
      filename = `${document.name}.pdf`
      break
      
    case 'docx':
      fileBuffer = await generateDOCX(document, options)
      filename = `${document.name}.docx`
      break
      
    case 'html':
      fileBuffer = await generateHTML(document, options)
      filename = `${document.name}.html`
      break
      
    case 'xlsx':
      fileBuffer = await generateExcel(document, options)
      filename = `${document.name}.xlsx`
      break
  }
  
  // 3. Upload para S3
  const key = `exports/${document.organization_id}/${documentId}/${filename}`
  await s3.putObject({
    Bucket: 'licitia-prod',
    Key: key,
    Body: fileBuffer,
    ContentType: getContentType(format)
  })
  
  // 4. Gerar pre-signed URL (válido por 24h)
  const downloadUrl = await s3.getSignedUrlPromise('getObject', {
    Bucket: 'licitia-prod',
    Key: key,
    Expires: 24 * 60 * 60
  })
  
  // 5. Notificar usuário
  await NotificationService.send(userId, {
    type: 'export_complete',
    title: 'Exportação concluída',
    message: `Seu documento "${document.name}" está pronto para download`,
    data: { downloadUrl, filename, format }
  })
  
  // 6. Enviar email (opcional)
  if (options.sendEmail) {
    await EmailService.sendExportReady(userId, {
      documentName: document.name,
      downloadUrl: downloadUrl
    })
  }
  
  return { downloadUrl, filename }
}, { connection: redis })

// Funções de geração
async function generatePDF(document, options) {
  const browser = await puppeteer.launch({ headless: true })
  const page = await browser.newPage()
  
  // Renderizar HTML
  const html = await renderDocumentToHTML(document, options)
  await page.setContent(html, { waitUntil: 'networkidle0' })
  
  // Gerar PDF
  const pdf = await page.pdf({
    format: 'A4',
    margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' },
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: options.header || '',
    footerTemplate: options.footer || '<div style="font-size: 10px; text-align: center; width: 100%;">Página <span class="pageNumber"></span> de <span class="totalPages"></span></div>'
  })
  
  await browser.close()
  return pdf
}

async function generateDOCX(document, options) {
  const doc = new Document({
    sections: [{
      properties: {},
      children: document.content.sections.map(section => 
        new Paragraph({
          text: section.title,
          heading: 'Heading1',
          children: section.paragraphs.map(p => 
            new Paragraph({ text: p.text })
          )
        })
      )
    }]
  })
  
  return await Packer.toBuffer(doc)
}

async function generateHTML(document, options) {
  const template = await fs.readFile('./templates/document.html', 'utf-8')
  const rendered = Mustache.render(template, {
    title: document.name,
    content: document.content,
    styles: options.customStyles || ''
  })
  return Buffer.from(rendered)
}

async function generateExcel(document, options) {
  // Para documentos estruturados com tabelas
  const workbook = new ExcelJS.Workbook()
  const worksheet = workbook.addWorksheet(document.name)
  
  // Adicionar dados
  document.content.tables.forEach(table => {
    // Headers
    worksheet.addRow(table.headers)
    
    // Rows
    table.rows.forEach(row => {
      worksheet.addRow(row)
    })
    
    // Espaçamento
    worksheet.addRow([])
  })
  
  return await workbook.xlsx.writeBuffer()
}
```

---

## ⚡ Fluxos de Dados em Tempo Real

### Fluxo 10: WebSocket para Notificações Real-Time

```mermaid
sequenceDiagram
    participant User1
    participant Frontend1
    participant User2
    participant Frontend2
    participant Gateway
    participant WebSocketServer
    participant Redis
    participant Service

    User1->>Frontend1: Login
    Frontend1->>Gateway: Authenticate
    Gateway-->>Frontend1: JWT token
    
    Frontend1->>WebSocketServer: Connect
    Note over Frontend1,WebSocketServer: ws://licitia.com?token={JWT}
    
    WebSocketServer->>WebSocketServer: Verify JWT
    WebSocketServer->>Redis: Subscribe: user:{userId}
    WebSocketServer->>Redis: Subscribe: org:{orgId}
    WebSocketServer-->>Frontend1: Connected
    
    User2->>Frontend2: Login e conecta WebSocket
    Frontend2->>WebSocketServer: Connect
    WebSocketServer->>Redis: Subscribe: user:{user2Id}
    WebSocketServer->>Redis: Subscribe: org:{orgId}
    
    Note over User1,Service: User1 cria um projeto
    
    User1->>Frontend1: Criar projeto
    Frontend1->>Gateway: POST /api/projects
    Gateway->>Service: createProject
    Service->>Service: Save to DB
    
    Service->>Redis: PUBLISH org:{orgId}
    Note over Redis: Event: project_created
    
    Redis-->>WebSocketServer: Receive event
    WebSocketServer->>WebSocketServer: Get connected clients for org
    
    WebSocketServer-->>Frontend1: project_created event
    WebSocketServer-->>Frontend2: project_created event
    
    Frontend1->>Frontend1: Update UI (optimistic)
    Frontend2->>Frontend2: Show notification
    Frontend2-->>User2: "Novo projeto criado"
    
    Note over User2,Service: User2 comenta no projeto
    
    User2->>Frontend2: Adicionar comentário
    Frontend2->>Gateway: POST /api/projects/{id}/comments
    Gateway->>Service: addComment
    Service->>Redis: PUBLISH project:{projectId}
    
    Redis-->>WebSocketServer: comment_added event
    WebSocketServer-->>Frontend1: Receive event
    WebSocketServer-->>Frontend2: Receive event
    
    Frontend1->>Frontend1: Append comment to list
    Frontend1-->>User1: Ver novo comentário
    Frontend2->>Frontend2: Optimistic update
```

**Implementação WebSocket Server**:
```javascript
// websocket/server.js
import { WebSocketServer } from 'ws'
import jwt from 'jsonwebtoken'
import Redis from 'ioredis'

const wss = new WebSocketServer({ port: 8080 })
const redis = new Redis()
const subscriber = new Redis()

// Map: userId -> WebSocket connections
const connections = new Map()

wss.on('connection', async (ws, req) => {
  try {
    // 1. Extrair e verificar token
    const token = new URL(req.url, 'ws://localhost').searchParams.get('token')
    const payload = jwt.verify(token, JWT_SECRET)
    
    const userId = payload.userId
    const orgId = payload.organizationId
    
    // 2. Armazenar conexão
    ws.userId = userId
    ws.orgId = orgId
    
    if (!connections.has(userId)) {
      connections.set(userId, new Set())
    }
    connections.get(userId).add(ws)
    
    // 3. Subscribe Redis channels
    await subscriber.subscribe(`user:${userId}`)
    await subscriber.subscribe(`org:${orgId}`)
    
    ws.send(JSON.stringify({ type: 'connected', userId }))
    
    // 4. Handle messages from client
    ws.on('message', (data) => {
      const message = JSON.parse(data)
      handleClientMessage(ws, message)
    })
    
    // 5. Handle disconnect
    ws.on('close', () => {
      connections.get(userId)?.delete(ws)
      if (connections.get(userId)?.size === 0) {
        connections.delete(userId)
      }
    })
    
  } catch (error) {
    ws.close(1008, 'Unauthorized')
  }
})

// Listen to Redis events
subscriber.on('message', (channel, message) => {
  const event = JSON.parse(message)
  
  // Broadcast to relevant clients
  if (channel.startsWith('user:')) {
    const userId = channel.split(':')[1]
    broadcastToUser(userId, event)
  } else if (channel.startsWith('org:')) {
    const orgId = channel.split(':')[1]
    broadcastToOrg(orgId, event)
  } else if (channel.startsWith('project:')) {
    const projectId = channel.split(':')[1]
    broadcastToProject(projectId, event)
  }
})

function broadcastToUser(userId, event) {
  const userConnections = connections.get(userId)
  if (userConnections) {
    userConnections.forEach(ws => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(event))
      }
    })
  }
}

function broadcastToOrg(orgId, event) {
  connections.forEach((wsSet, userId) => {
    wsSet.forEach(ws => {
      if (ws.orgId === orgId && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(event))
      }
    })
  })
}

// Service publishes events
class EventPublisher {
  static async publishProjectCreated(project) {
    await redis.publish(`org:${project.organization_id}`, JSON.stringify({
      type: 'project_created',
      data: project,
      timestamp: Date.now()
    }))
  }
  
  static async publishDocumentUpdated(document) {
    await redis.publish(`project:${document.project_id}`, JSON.stringify({
      type: 'document_updated',
      data: document,
      timestamp: Date.now()
    }))
  }
  
  static async publishUserNotification(userId, notification) {
    await redis.publish(`user:${userId}`, JSON.stringify({
      type: 'notification',
      data: notification,
      timestamp: Date.now()
    }))
  }
}
```

**Frontend WebSocket Client**:
```javascript
// hooks/useWebSocket.js
import { useEffect, useRef, useState } from 'react'

export function useWebSocket(token) {
  const [isConnected, setIsConnected] = useState(false)
  const [lastEvent, setLastEvent] = useState(null)
  const ws = useRef(null)
  const eventHandlers = useRef(new Map())
  
  useEffect(() => {
    // Connect
    ws.current = new WebSocket(`ws://localhost:8080?token=${token}`)
    
    ws.current.onopen = () => {
      console.log('✅ WebSocket connected')
      setIsConnected(true)
    }
    
    ws.current.onmessage = (event) => {
      const data = JSON.parse(event.data)
      setLastEvent(data)
      
      // Call registered handlers
      const handler = eventHandlers.current.get(data.type)
      if (handler) {
        handler(data)
      }
    }
    
    ws.current.onclose = () => {
      console.log('❌ WebSocket disconnected')
      setIsConnected(false)
      
      // Reconnect after 3 seconds
      setTimeout(() => {
        if (token) {
          window.location.reload() // Simplificado
        }
      }, 3000)
    }
    
    ws.current.onerror = (error) => {
      console.error('WebSocket error:', error)
    }
    
    // Cleanup
    return () => {
      ws.current?.close()
    }
  }, [token])
  
  // Subscribe to event type
  const on = (eventType, handler) => {
    eventHandlers.current.set(eventType, handler)
  }
  
  // Unsubscribe
  const off = (eventType) => {
    eventHandlers.current.delete(eventType)
  }
  
  // Send message
  const send = (data) => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(data))
    }
  }
  
  return { isConnected, lastEvent, on, off, send }
}

// Usage in component
function Dashboard() {
  const { token } = useAuth()
  const { isConnected, on, off } = useWebSocket(token)
  const [projects, setProjects] = useState([])
  
  useEffect(() => {
    // Subscribe to project_created events
    on('project_created', (event) => {
      toast.success(`Novo projeto: ${event.data.name}`)
      setProjects(prev => [event.data, ...prev])
    })
    
    // Subscribe to notifications
    on('notification', (event) => {
      toast.info(event.data.message)
    })
    
    return () => {
      off('project_created')
      off('notification')
    }
  }, [])
  
  return (
    <div>
      <div>Status: {isConnected ? '🟢 Online' : '🔴 Offline'}</div>
      {/* ... */}
    </div>
  )
}
```

---

## 📊 Métricas e Observabilidade

### Fluxo 11: Logging e Tracing Distribuído

```mermaid
graph LR
    Request[HTTP Request] --> Gateway
    
    Gateway --> TraceID[Generate Trace ID]
    TraceID --> Context[Propagate in Context]
    
    Context --> Service1[Project Service]
    Context --> Service2[Document Service]
    Context --> Service3[AI Orchestrator]
    
    Service1 --> Span1[Span: get_project]
    Service2 --> Span2[Span: get_document]
    Service3 --> Span3[Span: generate_content]
    
    Span1 --> Jaeger
    Span2 --> Jaeger
    Span3 --> Jaeger
    
    Gateway --> Log1[Structured Log]
    Service1 --> Log2[Structured Log]
    Service2 --> Log3[Structured Log]
    
    Log1 --> Loki
    Log2 --> Loki
    Log3 --> Loki
    
    Gateway --> Metrics1[Request Counter]
    Service1 --> Metrics2[Latency Histogram]
    Service3 --> Metrics3[AI Tokens Counter]
    
    Metrics1 --> Prometheus
    Metrics2 --> Prometheus
    Metrics3 --> Prometheus
    
    Prometheus --> Grafana
    Loki --> Grafana
    Jaeger --> Grafana
    
    style Gateway fill:#60a5fa
    style Jaeger fill:#a78bfa
    style Loki fill:#34d399
    style Prometheus fill:#f472b6
    style Grafana fill:#fbbf24
```

---

## 🎯 Conclusão

Este documento apresentou os principais fluxos técnicos da plataforma LicitIA:

✅ **Autenticação**: Login, JWT, refresh tokens, multi-tenancy  
✅ **Projetos e Documentos**: CRUD, edição colaborativa, auto-save  
✅ **IA**: Geração de conteúdo, RAG, streaming  
✅ **Compartilhamento**: Links, exportação multi-formato  
✅ **Tempo Real**: WebSockets, notificações  
✅ **Observabilidade**: Logs, traces, métricas  

Todos os fluxos foram projetados para:
- 🔒 **Segurança**: Autenticação, autorização, isolamento
- ⚡ **Performance**: Caching, async processing, streaming
- 📈 **Escalabilidade**: Stateless, queues, horizontal scaling
- 🔍 **Observabilidade**: Logs estruturados, tracing distribuído

---

📅 **Última atualização**: Outubro 2025  
👤 **Mantenedor**: Equipe Técnica LicitIA
