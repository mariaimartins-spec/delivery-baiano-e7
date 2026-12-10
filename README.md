
# delivery-baiano-e7

Sistema de pedidos de um delivery de comida baiana: o cliente monta o
pedido, a cozinha atualiza o status e a administradora cuida do cardápio.

## Integrantes

| Nome | Usuário no GitHub |
|---|---|
| Maria Izabel | mariaimartins |
| Kaylane | kaymnzess |
| Maria Paula | mariiawsz |

## Como rodar

Precisa do Node.js 26.

Na pasta do repositório:

    npm install
    npm start
    npm run dev
    npm test
    node src/pedido-agora.js

## Situação

Sprint 1 - Cardápio no ar. Scrum Master: Maria Izabel.

## Regras da Dona Ju

- Pedido mínimo de R$ 30,00 nos itens, sem contar a taxa de entrega.
- Cupom PRIMEIRA10: 10% de desconto nos itens, só na primeira compra.
- Entrega só nos bairros atendidos, cada um com a sua taxa.
- Pedidos das 11h às 22h.
- Pagamento em dinheiro ou Pix, na entrega.

## Bibliotecas

| Biblioteca | Versão | Para quê | Licença |
|---|---|---|---|
| dayjs | ^1.11.23 | data e hora do pedido em português | MIT |

## npm audit

Executado em 17/11/2026: found 0 vulnerabilities.

## Pedidos em arquivo

Os pedidos ficam em data/pedidos.json (fora do Git: cada máquina tem os seus).

    node src/salvar-pedido.js    # grava um pedido novo, com o próximo número
    node src/listar-pedidos.js   # mostra os pedidos gravados

## Testes manuais (Aula 14)

| # | O que fiz | Esperado | Deu certo? |
|---|---|---|---|
| 1 | Apaguei a pasta data e rodei node src/listar-pedidos.js | 0 pedido(s) no arquivo | sim |
| 2 | node src/salvar-pedido.js | Pedido 1 gravado: 3 pratos, R$ 46,00 | sim |
| 3 | node src/salvar-pedido.js de novo | Pedido 2 gravado | sim |
| 4 | Fechei o terminal, abri outro e rodei node src/listar-pedidos.js | 2 pedido(s) no arquivo, #1 e #2 | sim |
| 5 | Busquei o pedido 99 | O pedido 99 não existe | sim |

## Banco de dados (PostgreSQL)
Para testar sem instalar nada: db-fiddle.com, Database PostgreSQL 17.
Cole o `db/schema.sql` e, embaixo, o `db/seed.sql` no painel Schema SQL,
as consultas do `db/consultas.sql` no Query SQL, e clique em Run.
Na máquina, precisa do PostgreSQL 16 ou mais novo e do pgAdmin 4.
1. No pgAdmin: Databases > Create > Database, nome `delivery`.
2. Botão direito no `delivery` > Query Tool > Open File > `db/schema.sql` > F5.
3. Open File > `db/seed.sql` > F5.
4. Para conferir: `db/consultas.sql`, uma consulta por vez.
Para recomeçar do zero, rode o `schema.sql` e o `seed.sql` de novo.
Pelo psql (SQL Shell, no Windows), as barras do caminho são `/`:
\c delivery
\i 'D:/projetos/delivery-baiano-eN/db/schema.sql'
\i 'D:/projetos/delivery-baiano-eN/db/seed.sql'

## Configuração

1. Copie o `.env.example` para `.env`: `cp .env.example .env`
2. Gere um segredo e cole no `JWT_SEGREDO` do `.env`:
   `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`
3. O `.env` nunca vai para o GitHub.
## Publicação com Docker

O Delivery roda em containers: a API (Node 24) e o Nginx, que faz o papel de proxy reverso e atende em HTTPS. O banco continua no Supabase, na nuvem.

### Pré-requisitos

- Docker Desktop instalado e aberto (espere a baleia parar de animar)
- Git Bash
- Acesso ao projeto do Supabase da equipe, para obter a string de conexão do banco

### 1. Certificado HTTPS (uma vez por máquina)

Na raiz do projeto, no Git Bash:

```bash
mkdir -p nginx/certs

MSYS_NO_PATHCONV=1 openssl req -x509 -nodes \
  -newkey rsa:2048 -days 30 \
  -keyout nginx/certs/chave.pem \
  -out nginx/certs/certificado.pem \
  -subj "/CN=localhost" \
  -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"
```

A pasta `nginx/certs/` não vai para o Git. O certificado vale por 30 dias.

### 2. Arquivo `.env` (uma vez por máquina)

O `.env` fica na raiz do projeto e **nunca** vai para o Git nem para a imagem. Ele precisa ter estas variáveis:

| Variável | Para quê |
|---|---|
| `DATABASE_URL` | conexão com o banco no Supabase |
| `JWT_SEGREDO` | chave que assina os tokens de login |

Os valores reais não ficam no README. Peça a `DATABASE_URL` a quem administra o Supabase da equipe.

### 3. Subir a aplicação

```bash
docker compose up -d --build
docker compose ps
```

Em `ps`, os serviços `api` e `nginx` precisam estar **Up**.

### 4. Conferir

```bash
curl -k https://localhost:8443/produtos    # esperado: 200
curl -I http://localhost:8080              # esperado: 301
curl -k https://localhost:8443/pedidos     # esperado: 401 (sem token)
```

No navegador, abra `https://localhost:8443`. Clique em **Avançado** e depois em **Continuar para localhost**, porque o certificado é local.

### 5. Parar

```bash
docker compose down
```

Isso para e remove os containers. O banco no Supabase não é afetado.

### Erros comuns

| Mensagem | Causa | O que fazer |
|---|---|---|
| `failed to connect to the docker API` | Docker Desktop fechado | abrir e esperar a baleia |
| `env file ... not found` | `.env` ausente | criar o `.env` na raiz |
| `falta o JWT_SEGREDO` | variável ausente no `.env` | adicionar a linha |
| `api Restarting` | `DATABASE_URL` errada ou ausente | conferir o `.env` e ver `docker compose logs api` |
| `502 Bad Gateway` | a API caiu | `docker compose logs api` |
| `cannot load certificate` | certificado não gerado | refazer o passo 1 |
| `port is already allocated` | porta 8080 ou 8443 em uso | `docker ps` e parar o outro |
