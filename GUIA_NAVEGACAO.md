# 🧭 GUIA DE NAVEGAÇÃO - LicitaAI MVP

Este guia mostra como navegar e testar todas as funcionalidades do sistema.

---

## 🚀 INICIANDO O SISTEMA

```bash
cd licitai-mvp
npm run dev
```

Acesse: **http://localhost:5173**

---

## 📍 ROTEIRO DE TESTES

### 1️⃣ **DASHBOARD (Página Inicial)**

**URL:** `http://localhost:5173/`

**O que testar:**
- ✅ Visualize os 2 projetos mockados
- ✅ Veja a barra de progresso de cada projeto
- ✅ Observe os ícones de órgão, modalidade, data
- ✅ Hover nos cards (sombra aumenta)
- ✅ Clique no botão "➕ Novo Projeto" (canto superior direito)
- ✅ Clique em qualquer card de projeto

**Navegação:**
- Clique "Novo Projeto" → vai para `/novo-projeto`
- Clique em projeto → vai para `/projeto/1` ou `/projeto/2`

---

### 2️⃣ **NOVO PROJETO**

**URL:** `http://localhost:5173/novo-projeto`  
**Como chegar:** Dashboard → Botão "Novo Projeto" (ou sidebar)

**O que testar:**
- ✅ Preencha o campo "Nome do Projeto" (obrigatório)
- ✅ Selecione um "Órgão" no dropdown (obrigatório)
- ✅ Selecione uma "Modalidade" no dropdown (obrigatório)
- ✅ Preencha a "Descrição" (opcional)
- ✅ Marque alguns templates na lista de checkboxes
- ✅ Clique "Criar Projeto" (veja a notificação toast verde)
- ✅ Clique "Cancelar" para voltar

**Validação:**
- Tente submeter sem preencher campos obrigatórios
- Veja mensagens de erro em vermelho

**Navegação:**
- "Criar Projeto" → volta para `/` com toast de sucesso
- "Cancelar" → volta para `/`

---

### 3️⃣ **DETALHES DO PROJETO**

**URL:** `http://localhost:5173/projeto/1`  
**Como chegar:** Dashboard → Clique em qualquer card de projeto

**O que testar:**
- ✅ Veja informações completas do projeto
- ✅ Veja órgão, modalidade, status, data de criação
- ✅ Observe a barra de progresso geral
- ✅ Veja a lista de documentos em cards
- ✅ Cada documento tem ícone, nome, status e botões
- ✅ Hover nos cards de documentos
- ✅ Clique no botão "✏️ Editar" de qualquer documento
- ✅ Clique no botão "💬 Chat com IA" (canto superior direito)
- ✅ Clique em "← Voltar para Projetos"

**Navegação:**
- "✏️ Editar" no documento → vai para `/editor/1/1` (ou outro ID)
- "💬 Chat com IA" → vai para `/chat/1`
- "← Voltar" → volta para `/`

---

### 4️⃣ **TEMPLATES**

**URL:** `http://localhost:5173/templates`  
**Como chegar:** Sidebar → ícone "📄 Templates"

**O que testar:**
- ✅ Veja 5 templates mockados
- ✅ Veja o card especial de upload (primeiro card, borda tracejada)
- ✅ Hover no card de upload (fica azul)
- ✅ Clique no card de upload (abre seletor de arquivos)
- ✅ Selecione um arquivo qualquer (veja toast de sucesso)
- ✅ Veja o novo template aparecer na lista
- ✅ Clique em "Visualizar" (alert - funcionalidade simulada)
- ✅ Clique em "Editar" (alert - funcionalidade simulada)
- ✅ Clique em "Arquivar" (template vai para seção "Arquivados")
- ✅ Clique em "Excluir" (confirma e template é removido)
- ✅ Templates arquivados aparecem na seção "Templates Arquivados"

**Funcionalidades:**
- Upload simula e cria novo template com nome do arquivo
- Arquivar move para seção "Arquivados"
- Excluir remove permanentemente (com confirmação)

---

### 5️⃣ **CHAT COM IA**

**URL:** `http://localhost:5173/chat/1`  
**Como chegar:** Detalhes do Projeto → Botão "💬 Chat com IA"

**O que testar:**
- ✅ Veja 3 mensagens mockadas (1 IA, 1 usuário, 1 IA)
- ✅ Mensagens da IA aparecem à esquerda (fundo branco, avatar roxo)
- ✅ Mensagens do usuário aparecem à direita (fundo azul)
- ✅ Digite uma mensagem no input inferior
- ✅ Clique "Enviar" ou pressione Enter
- ✅ Sua mensagem aparece à direita
- ✅ Após 1 segundo, uma resposta simulada da IA aparece
- ✅ Clique em "← Voltar ao Projeto"

**Interatividade:**
- Digite qualquer texto e envie
- IA responde automaticamente (simulado)
- Scroll automático para última mensagem

**Navegação:**
- "← Voltar" → volta para `/projeto/1`

---

### 6️⃣ **EDITOR DE DOCUMENTOS** ⭐

**URL:** `http://localhost:5173/editor/1/1`  
**Como chegar:** Detalhes do Projeto → Card Documento → Botão "✏️ Editar"

**Layout:** 3 colunas (Navegação | Conteúdo | Assistente)

#### **COLUNA ESQUERDA - Navegação**
- ✅ Botão "← Voltar ao Projeto"
- ✅ Nome do documento no topo
- ✅ Lista de 9 seções clicáveis
- ✅ Seção ativa destacada em azul
- ✅ Clique em diferentes seções (visual muda)

#### **COLUNA CENTRAL - Conteúdo**
**Toolbar (topo):**
- ✅ Botões B, I, U (negrito, itálico, sublinhado)
- ✅ Dropdown de estilos (Normal, Título 1, 2, 3)
- ✅ Botão "✨ Melhorar com IA" (roxo) → toast
- ✅ Botão "💾 Salvar" (azul) → toast de sucesso

**Área de Edição:**
- ✅ Conteúdo mockado pré-carregado
- ✅ Simula papel A4 (fundo branco, sombra)
- ✅ Edite o texto clicando nele (contentEditable)
- ✅ Veja box de "💡 Sugestão da IA" no conteúdo
- ✅ Texto marcado em amarelo (highlight)

#### **COLUNA DIREITA - Assistente IA**
**Seção 1 - Pergunte à IA:**
- ✅ Input de pergunta
- ✅ Botão "Perguntar" → toast

**Seção 2 - Ações Rápidas:**
- ✅ 3 botões de ação (Sugerir estrutura, Verificar conformidade, Melhorar redação)
- ✅ Clique em qualquer botão → toast

**Seção 3 - Conformidade Legal:**
- ✅ 3 itens de checklist
- ✅ 2 com ✓ verde (ok)
- ✅ 1 com ⚠ amarelo (warning)

**Seção 4 - Referências:**
- ✅ 3 links simulados (Lei 14.133, Guia, TCU)

**Navegação:**
- "← Voltar ao Projeto" → volta para `/projeto/1`
- "💾 Salvar" → toast de sucesso (não volta automaticamente)

---

### 7️⃣ **CONFIGURAÇÕES**

**URL:** `http://localhost:5173/configuracoes`  
**Como chegar:** Sidebar → ícone "⚙️ Configurações"

**O que testar:**
- ✅ Página placeholder com ícone grande
- ✅ Mensagem informando que será implementada no futuro

---

## 🎯 SIDEBAR (Menu Lateral)

**Disponível em todas as páginas (exceto Editor)**

**Itens:**
- 🏠 **Projetos** → `/`
- ➕ **Novo Projeto** → `/novo-projeto`
- 📄 **Templates** → `/templates`
- ⚙️ **Configurações** → `/configuracoes`

**Comportamento:**
- Item ativo tem fundo azul claro e borda azul à esquerda
- Hover em item inativo tem fundo cinza claro
- Clique navega instantaneamente

---

## 🔔 HEADER (Barra Superior)

**Disponível em todas as páginas**

**Elementos:**
- 📋 Logo "LicitaAI" (esquerda)
- Subtítulo "Sistema de Gestão de Licitações"
- 🔔 Botão de notificações (direita)
- Avatar "U" + nome "Usuário" (direita)

---

## 🍞 NOTIFICAÇÕES TOAST

**Quando aparecem:**
- ✅ Ao criar novo projeto (verde)
- ✅ Ao fazer upload de template (verde)
- ✅ Ao arquivar template (azul)
- ✅ Ao excluir template (verde)
- ✅ Ao salvar documento no editor (verde)
- ✅ Ao clicar "Melhorar com IA" (azul)
- ✅ Ao fazer perguntas ao assistente (azul)
- ✅ Ao clicar ações rápidas (azul)

**Posição:** Canto superior direito  
**Duração:** 3 segundos  
**Fechamento:** Automático ou clique no X

---

## 🎨 ESTADOS VISUAIS

### Hover (Mouse em cima)
- Cards de projetos → sombra aumenta
- Botões → fundo escurece ligeiramente
- Itens da sidebar → fundo cinza claro
- Card de upload → fundo azul claro

### Active (Item selecionado)
- Item da sidebar → fundo azul + borda azul
- Seção do editor → fundo azul claro

### Disabled (Desabilitado)
- Botão "Enviar" no chat → opacidade 50% (quando vazio)
- Botão "Perguntar" → opacidade 50% (quando vazio)

---

## 📊 DADOS MOCKADOS

### Projetos (2)
1. **Licitação - Reforma Escola Municipal**
   - Órgão: Prefeitura Municipal
   - Modalidade: Concorrência
   - Progresso: 65%
   - 4 documentos

2. **Pregão - Equipamentos de Informática**
   - Órgão: Secretaria de Educação
   - Modalidade: Pregão Eletrônico
   - Progresso: 30%
   - 2 documentos

### Templates (5)
1. Edital Padrão - Pregão Eletrônico (ativo)
2. Termo de Referência (ativo)
3. Minuta de Contrato (ativo)
4. Planilha Orçamentária (ativo)
5. Modelo Antigo - Lei 8.666 (inativo)

---

## 🐛 COMPORTAMENTOS SIMULADOS

### ✅ Funcionam realmente:
- Navegação entre páginas
- Formulários com validação
- Upload de arquivos (simula)
- Criação/exclusão/arquivamento
- Edição de texto no editor
- Envio de mensagens no chat
- Notificações toast

### 🔮 Simulados (placeholders):
- Respostas da IA (texto fixo)
- Download de documentos (alert)
- Visualização de templates (alert)
- Formatação de texto (botões B, I, U)
- Melhorias com IA (toast apenas)
- Conformidade legal (dados estáticos)

---

## ✨ DICAS DE TESTE

1. **Comece pelo Dashboard** - é o ponto de entrada natural
2. **Crie um projeto novo** - veja o fluxo completo
3. **Entre em um projeto** - veja os documentos
4. **Abra o editor** - explore as 3 colunas
5. **Teste o chat** - envie mensagens
6. **Gerencie templates** - faça upload, arquive, exclua
7. **Use a sidebar** - navegue entre páginas
8. **Observe os toasts** - feedback de todas as ações

---

## 🎯 CHECKLIST DE TESTE RÁPIDO

- [ ] Dashboard carrega com 2 projetos
- [ ] Posso criar novo projeto
- [ ] Posso ver detalhes de projeto
- [ ] Posso editar documento no editor
- [ ] Editor tem 3 colunas funcionais
- [ ] Posso fazer upload de template
- [ ] Posso arquivar e excluir templates
- [ ] Chat envia e recebe mensagens
- [ ] Sidebar navega entre páginas
- [ ] Notificações toast aparecem
- [ ] Formulário valida campos obrigatórios
- [ ] Layout é responsivo

---

## 📱 RESPONSIVIDADE

O sistema é responsivo com breakpoints:
- **Mobile:** 1 coluna
- **Tablet (md):** 2 colunas
- **Desktop (lg):** 3-4 colunas

Teste redimensionando a janela do navegador!

---

## 🎉 APROVEITE O MVP!

Explore livremente, todas as funcionalidades principais estão implementadas e funcionando.

Para dúvidas ou problemas, consulte o arquivo `IMPLEMENTACAO.md`.
