# Runbook de implantação - Delivery Baiano (equipe E7)

Versão: v1.1.0 - revisado em 11/12/2026 por Maria Paula

## 1. O que precisa ter

- Docker Desktop instalado e aberto
- Git Bash
- Acesso ao repositório da equipe no GitHub
- O arquivo `.env`, com os valores pedidos a quem cuida do Supabase (nunca pelo GitHub nem pelo grupo)

## 2. Primeira implantação, do zero

| # | Comando ou ação | O que deve aparecer |
|---|---|---|
| 1 | `git clone <URL do repositório da equipe>` | a pasta do projeto criada |
| 2 | `cp .env.example .env` e preencher os valores com quem cuida do Supabase | o arquivo `.env` na raiz, sem valores vazios |
| 3 | <comando de gerar o certificado HTTPS, copiado do README> | os arquivos do certificado criados |
| 4 | `docker compose up -d --build` | os contêineres aparecem como `started` ou `running` |
| 5 | abrir `https://localhost:8443` | a página inicial, possivelmente com aviso de certificado |

## 3. Teste de fumaça (2 minutos, depois de toda implantação)

| ID | O que conferir | Esperado |
|---|---|---|
| F1 | `https://localhost:8443/saude` | `"status":"ok"`, `"banco":"ok"` e `"versao":"1.1.0"` |
| F2 | `https://localhost:8443/` | a página inicial carrega |
| F3 | `http://localhost:8080/` | a página de administração carrega |
| F4 | uma rota protegida sem token | `401` |
| F5 | login com o usuário de teste | o login funciona |
| F6 | um pedido completo no modo celular do navegador | o pedido é confirmado e o total aparece |

## 4. Atualizar para uma versão nova

1. Avisar a Dona Ju e combinar a janela de manutenção.
2. Fazer o backup: `npm run backup`.
3. Buscar as tags: `git fetch --tags`.
4. Trocar para a versão nova: `git checkout v<número da versão>`.
5. Subir de novo: `docker compose up -d --build`.
6. Rodar o teste de fumaça (seção 3).
7. Anotar a implantação no histórico (seção 8).

## 5. Voltar para a versão anterior (rollback)

1. Parar os contêineres: `docker compose down`.
2. Voltar para a tag anterior: `git checkout v<versão anterior>`.
3. Subir de novo: `docker compose up -d --build`.
4. Rodar o teste de fumaça (seção 3).

Atenção: se a versão nova alterou o banco, voltar o código não desfaz essa mudança. Nesse caso, restaure o backup (seção 6) antes de subir a versão anterior, e anote no histórico.

## 6. Backup e restauração

- **Quando fazer:** antes de cada atualização.
- **Comando:** `npm run backup`. O arquivo é salvo na pasta `backups/`.
- **Onde guardar:** só no computador de quem faz a implantação. Nunca no GitHub, no WhatsApp ou no Classroom, porque o arquivo tem nome, e-mail, telefone e hash de senha dos clientes.
- **Como testar:** `npm run restaurar -- backups/<nome do arquivo>`. Cada tabela precisa mostrar `OK`.

## 7. Problemas comuns

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| erro de conexão com o Docker | Docker Desktop fechado | abrir o Docker Desktop, esperar iniciar e repetir o comando |
| erro de "porta já em uso" | outro programa usando a porta (3000, 8080 ou 8443) | fechar o programa ou o terminal que usa a porta e subir de novo |
| erro de banco ou de `DATABASE_URL` | `.env` com a URI errada ou ausente | conferir o `.env` com quem cuida do Supabase (URI do Session pooler) |
| aviso de certificado no navegador | certificado local não reconhecido | aceitar o certificado local para `localhost` |

## 8. Histórico de implantações

| Data | Versão | Quem | Resultado |
|---|---|---|---|
| 10/12/2026 | v1.0.0 | <quem implantou> | <o que aconteceu> |
| 11/12/2026 | v1.1.0 | Maria Paula | validação local com `npm run api`; cadastro com telefone formatado falhou (issue <#>) |
