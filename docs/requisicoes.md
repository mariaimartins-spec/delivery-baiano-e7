# Requisições da API (Aula 16)

Ligar o servidor: `npm run api`. Testar em outro terminal, no Git Bash.

| # | Requisição | Esperado | Deu certo? |
|---|---|---|---|
| 1 | `curl -i localhost:3000/produtos` | 200, os 5 pratos ativos | |
| 2 | `curl -i localhost:3000/produtos/3` | 200, a moqueca | |
| 3 | `curl -i localhost:3000/produtos/50` | 404, prato 50 não existe | |
| 4 | `POST /pedidos` com 3 acarajés para a Barra às 12h | 201, total 4200 | |
| 5 | `POST /pedidos` para Liberdade | 400, não entregamos em Liberdade | |
| 6 | `POST /pedidos` com o prato 99 | 400, prato 99 não existe | |
| 7 | `curl -i localhost:3000/pedidos/1` | 200, o pedido 1 | |
| 8 | `curl -i localhost:3000/pedidos/999` | 404, pedido 999 não existe | |
| 9 | `PATCH /pedidos/1/status` com "saiu para entrega" | 200, o pedido com o status novo | |
| 10 | `PATCH /pedidos/1/status` com "voando" | 400, status inválido | |
| 11 | `PATCH /pedidos/999/status` com "entregue" | 404, pedido 999 não existe | |

Conferido de novo em 30/11, depois das camadas (Aula 20): as 11 deram o mesmo resultado.

## LGPD (Aula 26)

| # | Requisição | Esperado | Deu certo? |
|---|---|---|---|
| L1 | cadastro sem aceitouPrivacidade | 400, aceite o aviso de privacidade | |
| L2 | cadastro com "aceitouPrivacidade": "sim" (texto) | 400 | |
| L3 | cadastro com "aceitouPrivacidade": true | 201, consentimento com versão e data | |
| L4 | GET /privacidade.html no navegador | 200, o aviso | |
| L5 | DELETE /auth/conta sem token | 401 | |
| L6 | DELETE /auth/conta com o token da cozinha | 403 | |
| L7 | DELETE /auth/conta com o token da Joana | 200, conta excluída, 1 pedido anonimizado | |
| L8 | login com o e-mail e a senha da Joana | 401, e-mail ou senha inválidos | |
| L9 | GET /auth/eu com o token antigo da Joana | 401, usuário não existe mais | |
| L10 | GET /pedidos/1 com o token da cozinha | 200, cliente "Cliente removido", total igual | |
| L11 | cadastro de novo com joana@email.com | 201, o e-mail ficou livre | |
| L12 | procurar "senha" e "eyJ" (token) no data/auditoria.log | nenhuma linha | |
