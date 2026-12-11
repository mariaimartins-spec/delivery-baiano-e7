# Runbook de implantação - Delivery Baiano (Equipe E7)

Versão: v1.1.0 - revisado em 11/12/2026 por Maria Isabel dos Santos Nascimento Martins

## 1. O que precisa ter

- Docker Desktop instalado e aberto (esperar a baleia parar de animar).
- Git e Git Bash instalados.
- Acesso ao repositório da equipe no GitHub (delivery-baiano-e7).
- Acesso ao projeto do Supabase da equipe, para obter a string de conexão do banco (`DATABASE_URL`, no botão Connect do painel). Ela vai só no arquivo `.env`, que nunca vai para o GitHub nem para o grupo.
- Detalhes em `docs/implantacao-requisitos.md`.

## 2. Primeira implantação, do zero

| # | Comando ou ação | O que deve aparecer |
|---|---|---|
| 1 | `git clone https://github.com/mariaimartins-spec/delivery-baiano-e7.git` | Mensagens "Cloning into..." e, no fim, a pasta do projeto criada |
| 2 | `cd delivery-baiano-e7` e `git checkout v1.1.0` | Aviso de "detached HEAD", normal para tag. `git describe --tags` mostra `v1.1.0` |
| 3 | `cp .env.example .env` e colocar o `DATABASE_URL` do botão Connect do painel do Supabase | `ls -a` mostra o `.env` na pasta |
| 4 | Gerar o certificado HTTPS (comando logo abaixo da tabela), no Git Bash, na raiz do projeto | Os arquivos `chave.pem` e `certificado.pem` na pasta `nginx/certs/`. Conferir com `ls nginx/certs` |
| 5 | `docker compose up -d --build` | O build roda e, no fim, os contêineres aparecem como "Started". `docker compose ps` mostra os dois serviços, `api` e `nginx`, com estado "running" |
| 6 | Abrir `https://localhost:8443` | O navegador avisa que o certificado não é confiável (é autoassinado). Clicar em Avançado e continuar mesmo assim. Aparece a tela inicial do Delivery |

**Comando do passo 4** (Git Bash, na raiz do projeto):

```
mkdir -p nginx/certs

MSYS_NO_PATHCONV=1 openssl req -x509 -nodes \
  -newkey rsa:2048 -days 30 \
  -keyout nginx/certs/chave.pem \
  -out nginx/certs/certificado.pem \
  -subj "/CN=localhost" \
  -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"
```

A pasta `nginx/certs/` não vai para o Git, por isso o certificado precisa ser gerado em cada máquina nova. Ele vale por 30 dias.

Ao terminar a demonstração: rodar `docker compose down` e apagar o `.env`.

## 3. Teste de fumaça (2 minutos, depois de toda implantação)

| ID | O que conferir | Esperado |
|---|---|---|
| F1 | `https://localhost:8443/saude` | `"status":"ok"`, `"banco":"ok"` e `"versao":"1.1.0"` |
| F2 | `https://localhost:8443/` | A página inicial do Delivery abre, sem erro |
| F3 | `http://localhost:8080/` | Redireciona (301) para `https://localhost:8443/` |
| F4 | Abrir `https://localhost:8443/auth/eu` sem estar logado | Status 401 e `{"erro":"faça login para continuar"}` |
| F5 | Login com o usuário de teste, pela tela de login do sistema | Entra sem erro e o sistema segue logado |
| F6 | Logado como cliente, no modo celular do navegador: montar um pedido no cardápio, ver o total e confirmar | O pedido é criado, a tela mostra o total e a confirmação |

Se qualquer item falhar, não apresentar nem entregar: ver a seção 7 ou fazer o rollback (seção 5). Nunca usar a rota de excluir conta (`DELETE /auth/conta`) em teste: ela apaga o usuário logado.

## 4. Atualizar para uma versão nova

1. Avisar a Dona Ju que vai haver manutenção (janela de manutenção combinada).
2. Fazer o backup antes de tudo: `npm run backup`. Deve aparecer "backup salvo em backups/...".
3. Buscar as versões novas: `git fetch --tags`.
4. Trocar para a versão: `git checkout v<nova>` (exemplo: `git checkout v1.2.0`).
5. Subir de novo: `docker compose up -d --build`. Esperar os dois contêineres ficarem "running".
6. Rodar o teste de fumaça (seção 3). O F1 precisa mostrar a versão nova.
7. Anotar no Histórico de implantações (seção 8): data, versão, quem fez e o resultado.

## 5. Voltar para a versão anterior (rollback)

**Quando voltar:** se depois da atualização algum item do teste de fumaça falhar e não der para resolver em poucos minutos.

**Comandos:**

1. `git checkout v1.0.0` (ou a versão que estava funcionando antes)
2. `docker compose up -d --build`
3. Conferir se o sistema voltou a responder em `https://localhost:8443/`.

Atenção: a v1.0.0 não tem a rota `/saude`, então o F1 não vale nela. Conferir F2 a F6.

**Se a versão nova mudou o banco:** voltar o código não desfaz a mudança no banco. Nesse caso, usar o último arquivo de backup (feito no passo 2 da seção 4) para conferir o que havia antes e refazer as tabelas com quem cuida do Supabase. Não apagar nada sem ter o backup em mãos.

## 6. Backup e restauração

- **Quando fazer:** antes de toda atualização e antes de rodar de novo o `db/supabase.sql` (ele começa com `DROP TABLE`).
- **Comando:** `npm run backup`. Aparecem as contagens por tabela e o nome do arquivo salvo em `backups/`.
- **Onde guardar:** na pasta `backups/` do computador de quem cuida do Supabase. Essa pasta está no `.gitignore` e no `.dockerignore`.
- **Quem pode ter o arquivo:** só quem cuida do Supabase. O arquivo tem nome, e-mail, telefone e hash da senha dos clientes. Nunca vai para o GitHub, para o grupo do WhatsApp nem para o Classroom (LGPD).
- **Como testar a restauração:** `npm run restaurar -- backups/<arquivo>.json`. Deve aparecer "OK" em todas as tabelas e, no fim, "restauração conferida". O teste usa uma pasta separada no banco (schema `restauro`) e desfaz tudo no final, então não mexe nas tabelas de verdade. Ele só prova que o backup serve.

## 7. Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| `docker compose up` dá erro de conexão com o Docker | Docker Desktop fechado | Abrir o Docker Desktop, esperar ele iniciar e rodar o comando de novo |
| Erro de "port is already allocated" ou "address already in use" | Porta 8080 ou 8443 ocupada por outro programa ou por um contêiner antigo | Rodar `docker compose down`, fechar o programa que usa a porta e subir de novo |
| `/saude` mostra `"banco":"fora do ar"` (503) ou a API não conecta | `DATABASE_URL` errado no `.env` | Copiar de novo o `DATABASE_URL` do botão Connect do painel do Supabase, salvar o `.env` e rodar `docker compose up -d --build` |
| O navegador mostra "Sua conexão não é particular" | Certificado autoassinado | Clicar em Avançado e continuar para localhost. É esperado |
| O navegador recusa o HTTPS de vez, ou o Nginx não sobe | Certificado vencido (vale 30 dias) ou pasta `nginx/certs/` vazia | Gerar de novo com o comando do passo 4 e rodar `docker compose up -d --build` |

## 8. Histórico de implantações

| Data | Versão | Quem | Resultado |
|---|---|---|---|
| 10/12/2026 | v1.0.0 | mariiawsz (tag no GitHub) | Tag v1.0.0 publicada com Docker + Nginx, banco no Supabase, login, perfis e LGPD (ver CHANGELOG) |
| 11/12/2026 | v1.1.0 | kaymnzess (tag no GitHub) | Tag v1.1.0 publicada com /saude e backup. Teste de fumaça a ser rodado no ensaio |
