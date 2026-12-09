# Matriz de permissões do Delivery

Quem pode acessar cada rota da API, por perfil.

- **sim**: o perfil pode usar a rota.
- **não**: o perfil não pode usar a rota.
- **só o seu**: o cliente só acessa o que é dele (por exemplo, os próprios pedidos).

A coluna "Existe hoje?" mostra se a rota já foi implementada na API. As rotas marcadas com "não" fazem parte do plano e serão feitas nas próximas aulas.

| Rota | Visitante | Cliente | Cozinha | Admin | Existe hoje? |
|---|---|---|---|---|---|
| GET /produtos e GET /produtos/:id | sim | sim | sim | sim | sim |
| GET /bairros | sim | sim | sim | sim | não |
| POST /auth/cadastro e /auth/login | sim | sim | sim | sim | não |
| POST /pedidos | não | sim | não | não | sim |
| GET /pedidos/:id | não | só o seu | sim | sim | sim |
| GET /pedidos (a fila) | não | não | sim | sim | não |
| PATCH /pedidos/:id/status | não | não | sim | sim | sim |
| POST, PUT e DELETE /produtos | não | não | não | sim | não |
| GET /relatorios/pedidos.csv | não | não | não | sim | não |

## Respostas de erro

- **401 Unauthorized**: a pessoa não entrou (não provou quem é).
- **403 Forbidden**: a pessoa entrou, mas o perfil não pode usar a rota.

## Princípio

Cada perfil tem só o que precisa (menor privilégio). Se a senha da cozinha vazar, o estrago fica pequeno.