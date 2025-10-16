# Makefile para gerenciar containers Docker do Licitia MVP

# Variáveis
COMPOSE_FILE = docker-compose.yml
PROJECT_NAME = licitia-mvp

# Comandos de produção
.PHONY: build up down restart logs clean

# Construir e subir em produção
build:
	docker-compose -f $(COMPOSE_FILE) build

# Subir em produção
up:
	docker-compose -f $(COMPOSE_FILE) up -d

# Parar containers
down:
	docker-compose -f $(COMPOSE_FILE) down

# Reiniciar containers
restart: down up

# Ver logs
logs:
	docker-compose -f $(COMPOSE_FILE) logs -f

# Limpar containers, imagens e volumes não utilizados
clean:
	docker-compose -f $(COMPOSE_FILE) down -v --remove-orphans
	docker system prune -af

# Comandos de desenvolvimento
.PHONY: dev-up dev-down dev-logs dev-build

# Subir em modo desenvolvimento
dev-up:
	docker-compose -f $(COMPOSE_FILE) --profile dev up -d app-dev

# Parar desenvolvimento
dev-down:
	docker-compose -f $(COMPOSE_FILE) --profile dev down

# Ver logs desenvolvimento
dev-logs:
	docker-compose -f $(COMPOSE_FILE) logs -f app-dev

# Build desenvolvimento
dev-build:
	docker-compose -f $(COMPOSE_FILE) build app-dev

# Comandos utilitários
.PHONY: shell install

# Acesso shell do container
shell:
	docker-compose -f $(COMPOSE_FILE) exec app sh

# Instalar nova dependência
install:
	docker-compose -f $(COMPOSE_FILE) exec app-dev npm install $(package)

# Status dos containers
status:
	docker-compose -f $(COMPOSE_FILE) ps

# Ajuda
help:
	@echo "Comandos disponíveis:"
	@echo "  build      - Construir imagens"
	@echo "  up         - Subir em produção (porta 3000)"
	@echo "  down       - Parar containers"
	@echo "  restart    - Reiniciar containers"
	@echo "  logs       - Ver logs"
	@echo "  clean      - Limpar recursos Docker"
	@echo ""
	@echo "  dev-up     - Subir em desenvolvimento (porta 5173)"
	@echo "  dev-down   - Parar desenvolvimento"
	@echo "  dev-logs   - Ver logs desenvolvimento"
	@echo "  dev-build  - Build desenvolvimento"
	@echo ""
	@echo "  shell      - Acesso shell container"
	@echo "  status     - Status dos containers"
	@echo "  install    - Instalar dependência (make install package=nome-do-pacote)"