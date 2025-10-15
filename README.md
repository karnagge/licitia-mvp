# 📋 LicitaAI - Sistema de Gestão de Licitações

MVP de um sistema web para auxílio na criação de documentos de licitações públicas com assistência de IA.

## 🎯 Objetivo

Protótipo navegável (wireframe clicável) que demonstra as funcionalidades principais de um sistema que auxilia na criação de documentos para licitações públicas, seguindo as leis brasileiras (Lei 14.133/2021) e utilizando templates de órgãos.

## 🚀 Tecnologias

- **React 18** - Biblioteca JavaScript para interfaces
- **Vite** - Build tool moderna e rápida
- **React Router** - Navegação entre páginas (SPA)
- **Tailwind CSS** - Framework de estilização utilitária
- **React Context API** - Gerenciamento de estado global
- **React Toastify** - Notificações toast

## 📁 Estrutura do Projeto

```
licitai-mvp/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── layout/         # Header, Sidebar, Layout
│   │   ├── cards/          # ProjectCard, DocumentCard, TemplateCard
│   │   ├── forms/          # ProjectForm
│   │   ├── editor/         # Componentes do editor
│   │   └── chat/           # Componentes de chat
│   │
│   ├── pages/              # Páginas da aplicação
│   │   ├── Dashboard.jsx
│   │   ├── NewProject.jsx
│   │   ├── ProjectDetails.jsx
│   │   ├── Templates.jsx
│   │   ├── Chat.jsx
│   │   ├── Editor.jsx
│   │   └── Settings.jsx
│   │
│   ├── context/            # Context API
│   │   └── AppContext.jsx
│   │
│   ├── data/               # Dados mock
│   │   ├── projects.js
│   │   ├── templates.js
│   │   └── mockContent.js
│   │
│   ├── utils/              # Utilitários
│   │   ├── constants.js
│   │   └── helpers.js
│   │
│   ├── App.jsx             # Componente raiz com rotas
│   └── main.jsx            # Entry point
```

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

## 🎯 Próximos Passos (Fora do MVP)

- [ ] Integração com API de IA real (GPT-4, Claude, etc)
- [ ] Backend com autenticação
- [ ] Persistência de dados (banco de dados)
- [ ] Download real de documentos
- [ ] Upload real de templates
- [ ] Versionamento de documentos
- [ ] Colaboração em tempo real
- [ ] Conformidade legal automatizada
- [ ] Geração de PDF

## 📄 Licença

Este é um projeto de demonstração/MVP para fins educacionais.

## 👥 Contato

Sistema desenvolvido como MVP para validação de conceito do LicitaAI.
