# 🐳 Docker Setup - Licitia MVP

Este projeto está configurado para rodar com Docker tanto em **produção** quanto em **desenvolvimento**.

## 📋 Pré-requisitos

- Docker
- Docker Compose
- Make (opcional, para usar os comandos facilitados)

## 🚀 Uso Rápido

### Produção

```bash
# Construir e subir a aplicação
make build
make up

# Ou usando docker-compose diretamente
docker-compose up -d --build
```

A aplicação estará disponível em: **http://localhost:3000**

### Desenvolvimento

```bash
# Subir em modo desenvolvimento (com hot reload)
make dev-up

# Ou usando docker-compose diretamente
docker-compose --profile dev up -d app-dev
```

A aplicação estará disponível em: **http://localhost:5173**

## 📁 Estrutura dos Arquivos Docker

```
├── Dockerfile              # Build de produção (nginx)
├── Dockerfile.dev          # Build de desenvolvimento (vite dev server)
├── docker-compose.yml      # Orquestração dos containers
├── nginx.conf              # Configuração customizada do nginx
├── .dockerignore           # Arquivos ignorados no build
└── Makefile               # Comandos facilitados
```

## 🛠️ Comandos Disponíveis

### Usando Make (Recomendado)

```bash
# Produção
make build      # Construir imagens
make up         # Subir aplicação
make down       # Parar containers
make restart    # Reiniciar
make logs       # Ver logs
make clean      # Limpar recursos Docker

# Desenvolvimento
make dev-up     # Subir desenvolvimento
make dev-down   # Parar desenvolvimento  
make dev-logs   # Ver logs desenvolvimento

# Utilitários
make status     # Status dos containers
make shell      # Acesso shell do container
make help       # Ver todos os comandos
```

### Usando Docker Compose Diretamente

```bash
# Produção
docker-compose up -d --build
docker-compose down
docker-compose logs -f

# Desenvolvimento
docker-compose --profile dev up -d app-dev
docker-compose --profile dev down
docker-compose logs -f app-dev
```

## 🔧 Configurações

### Portas

- **Produção**: http://localhost:3000
- **Desenvolvimento**: http://localhost:5173

### Volumes (Desenvolvimento)

O container de desenvolvimento monta o código fonte como volume para permitir hot reload:

```yaml
volumes:
  - .:/app
  - /app/node_modules
```

### Nginx (Produção)

O nginx está configurado com:
- Suporte a SPA (Single Page Application)
- Cache para assets estáticos
- Compressão gzip
- Headers de segurança

## 🐛 Troubleshooting

### Porta já em uso

```bash
# Ver o que está usando a porta
sudo lsof -i :3000  # ou :5173 para dev

# Mudar a porta no docker-compose.yml
ports:
  - "8080:80"  # muda para porta 8080
```

### Erro "vite: not found" no build

Este erro ocorre quando o build tenta usar `npm ci --only=production` que não instala devDependencies (incluindo Vite).

**Solução:** O Dockerfile correto deve usar `RUN npm ci` (sem --only=production):

```dockerfile
# ❌ Errado
RUN npm ci --only=production

# ✅ Correto  
RUN npm ci
```

**Para EasyPanel/serviços de deploy:**
1. Faça commit da correção
2. Push para o repositório
3. Redeploy no serviço

### Node.js version incompatibility

Vite 7+ requer Node.js 20.19+ ou 22.12+. Se você ver erros sobre `crypto.hash is not a function`:

```dockerfile
# ❌ Versão antiga
FROM node:18-alpine

# ✅ Versão compatível
FROM node:20-alpine
```

### Limpar tudo e recomeçar

```bash
make clean
make build
make up
```

### Logs de debug

```bash
# Ver logs em tempo real
make logs

# Ou para desenvolvimento
make dev-logs
```

## 🔄 Workflow Recomendado

### Para Desenvolvimento

1. `make dev-up` - Sobe o container de desenvolvimento
2. Edite os arquivos normalmente
3. O Vite fará hot reload automaticamente
4. `make dev-logs` - Para acompanhar os logs se necessário

### Para Produção/Teste

1. `make build` - Constrói a imagem otimizada
2. `make up` - Sobe o container com nginx
3. Teste em http://localhost:3000
4. `make down` - Para parar quando terminar

### Deploy

Para fazer deploy em produção, você pode usar a imagem construída:

```bash
# Fazer tag da imagem
docker tag licitia-mvp-app:latest seu-registry/licitia-mvp:v1.0.0

# Push para registry
docker push seu-registry/licitia-mvp:v1.0.0
```

## 🚀 Deploy no EasyPanel

### Configuração Recomendada

1. **Source**: Conecte seu repositório GitHub
2. **Build Method**: Docker
3. **Dockerfile**: Use o Dockerfile na raiz do projeto
4. **Port**: 80 (porta do nginx)
5. **Environment**: Production

### Checklist de Deploy

- [x] Node.js 20+ no Dockerfile
- [x] `npm ci` (sem --only=production)  
- [x] Build command: `npm run build`
- [x] Nginx configurado para SPA
- [x] Port 80 exposta

### Troubleshooting EasyPanel

**❌ Erro: "vite: not found"**
- Causa: Dockerfile usando `--only=production`
- Solução: Commit a correção e redeploy

**❌ Erro: "crypto.hash is not a function"**  
- Causa: Node.js 18 incompatível com Vite 7+
- Solução: Usar `FROM node:20-alpine`

**✅ Deploy bem-sucedido:**
- Build completo sem erros
- Aplicação acessível na URL do EasyPanel
- SPA funcionando (React Router)