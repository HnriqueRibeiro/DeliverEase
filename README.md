# 📦 DeliverEase API

Uma API RESTful robusta e escalável desenvolvida para o gerenciamento eficiente de entregas. O DeliverEase otimiza o fluxo logístico, permitindo o controle de usuários, sessões seguras e o rastreamento preciso do status e histórico (logs) de cada entrega.

## 🚀 Tecnologias Utilizadas

Este projeto foi construído utilizando as melhores práticas de mercado para garantir performance e manutenibilidade:

* **[Node.js](https://nodejs.org/) & [Express](https://expressjs.com/)**: Construção da API e gerenciamento das requisições HTTP.
* **[TypeScript](https://www.typescriptlang.org/)**: Tipagem estática para maior segurança, autocompletar inteligente e prevenção de erros em tempo de desenvolvimento.
* **[Prisma ORM](https://www.prisma.io/)**: Modelagem de dados, migrations e comunicação eficiente com o banco de dados.
* **[PostgreSQL](https://www.postgresql.org/)**: Banco de dados relacional robusto.
* **[Docker](https://www.docker.com/)**: Conteneirização do ambiente de banco de dados, garantindo consistência entre ambientes.
* **JWT (JSON Web Token)**: Autenticação segura de usuários.

## 📂 Arquitetura e Estrutura de Pastas

A arquitetura do projeto foi desenhada visando a clareza e a separação de responsabilidades.

```text
📦 src
 ┣ 📂 configs       # Configurações centrais (ex: chaves e parâmetros de autenticação)
 ┣ 📂 controllers   # Lógica de controle (Users, Sessions, Deliveries, Status, Logs)
 ┣ 📂 database      # Inicialização e configuração do Prisma Client
 ┣ 📂 middlewares   # Interceptadores (autenticação, autorização de rotas e tratamento global de erros)
 ┣ 📂 routes        # Definição e agrupamento dos endpoints da API
 ┣ 📂 types         # Extensões e definições de tipagem customizadas para o TypeScript
 ┣ 📂 utils         # Utilitários globais (ex: classe AppError para padronização de respostas de erro)
 ┣ 📜 app.ts        # Configuração da aplicação Express e injeção de middlewares
 ┣ 📜 env.ts        # Validação centralizada das variáveis de ambiente
 ┗ 📜 server.ts     # Ponto de entrada (entrypoint) que inicializa o servidor web
```
## ⚙️ Como Rodar o Projeto Localmente
Siga os passos abaixo para executar a aplicação no seu ambiente de desenvolvimento.

Pré-requisitos
Node.js instalado

Docker e Docker Compose (para rodar o banco PostgreSQL localmente)

### Passos
Clone o repositório:

Bash
git clone [https://github.com/HnriqueRibeiro/DeliverEase.git](https://github.com/HnriqueRibeiro/DeliverEase.git)
cd DeliverEase
Instale as dependências:

Bash
npm install
Configuração de Variáveis de Ambiente:
Crie um arquivo .env na raiz do projeto (use o .env-example como base) e configure as credenciais:

Snippet de código
DATABASE_URL="postgresql://usuario:senha@localhost:5432/deliverease_db?schema=public"
PORT=3000
JWT_SECRET="sua_chave_secreta_aqui"
Inicie o Banco de Dados (via Docker):

Bash
docker-compose up -d
Execute as Migrations do Prisma:
Sincronize as tabelas com o banco de dados:

Bash
npx prisma migrate dev
Inicie o Servidor:

Bash
npm run dev
A aplicação estará rodando na porta configurada (padrão: http://localhost:3000).

## 📖 Principais Rotas da API

Autenticação e Usuários

POST /users - Criação de novos usuários no sistema.

POST /sessions - Autenticação (Login) com retorno de token JWT.

Entregas (Deliveries)

POST /deliveries - Cadastro de uma nova entrega.

GET /deliveries - Listagem das entregas cadastradas.

PATCH /deliveries/:id/status - Atualização do status de uma entrega específica.

Logs

GET /deliveries/:id/logs - Histórico completo de alterações de uma entrega.
