# Plano de validação - Delivery Baiano (equipe E7)

## 1. Como a equipe valida
- Verificação: o npm test confere se o código faz o que foi especificado.
- Validação: cada requisito abaixo é conferido do jeito que a Dona Ju e os clientes vão usar o sistema.
- Rodado em: 08/12/2026 (rodada anterior) e 11/12/2026 (validação final), por: Maria Paula

## 2. Matriz de rastreabilidade

| ID | Requisito | Tipo | Critério de aceite | Como conferir | Resultado | Issue |
|---|---|---|---|---|---|---|
| RQ01 | O cardápio mostra cada prato com nome, descrição e preço em reais | funcional | Dado o servidor no ar, Quando faço GET /produtos, Então a API responde 200 com os 5 pratos ativos, cada um com nome e preço | GET /produtos com curl | passou (11/12: HTTP 200) | |
| RQ03 | Só entrega nos bairros atendidos | funcional | Dado um pedido com 1 Bobó de camarão para Liberdade às 13h, Quando é enviado, Então a API responde 400 com "não entregamos em Liberdade" | npm test (cenário 5) e requisição 5 do docs/requisicoes.md | passou (08/12, npm test, cenário 5) | |
| RQ04 | Pedido fora do horário das 11h às 22h é recusado | funcional | Dado 1 Moqueca de peixe para Itapuã, Quando o pedido é feito às 22h em ponto, Então a API responde 400 com "pedidos só das 11h às 22h" | npm test (cenário 4) | passou (08/12, npm test, cenário 4) | |
| RQ05 | Total = itens, menos o desconto, mais a taxa do bairro | funcional | Dado 3 Acarajés (R$ 36,00) para a Barra às 12h, sem cupom, Quando o pedido é feito, Então a API responde 201 com total R$ 42,00 | requisição 4 do docs/requisicoes.md e npm test (cenário 1) | passou (08/12: POST /pedidos, total 4200, status 201) | |
| RQ06 | Pedido com menos de R$ 30,00 em itens é recusado | funcional | Dado um cliente logado, no horário, Quando ele pede 1 Acarajé e 1 Cocada (R$ 18,00) para a Barra, Então a API responde 400 com "abaixo do mínimo" e o pedido não é gravado | npm test (cenário 3) | passou (08/12, npm test, cenário 3) | |
| RQ07 | PRIMEIRA10 dá 10% nos itens, só na primeira compra | funcional | Dado subtotal de R$ 30,00, Quando usa PRIMEIRA10 na primeira compra, Então o desconto é R$ 3,00; na segunda compra, Então o desconto é R$ 0,00 | npm test (teste do PRIMEIRA10) | passou (08/12, npm test) | |
| RQ12 | A cozinha vê a fila de pedidos, do mais antigo para o mais novo | funcional (perfil cozinha) | Dado um usuário com perfil cozinha logado, Quando faz GET /pedidos, Então a API responde 200 com a lista, o pedido mais antigo primeiro; com o token de cliente, Então responde 403 | GET /pedidos com o token da cozinha | não deu para rodar (11/12): sem conta da cozinha; src/criar-usuario.js não está na máquina | |
| RQ14 | Só a administradora cadastra, altera e desativa pratos | funcional (perfil admin) | Dado um cliente logado, Quando faz POST /produtos, Então a API responde 403 e o prato não é criado; com o token da admin, Então responde 201 | POST /produtos com o token de cliente e depois com o da admin | passou (11/12: cliente 403, admin 201) | |
| RQ15 | A administradora baixa os pedidos em planilha (CSV) | funcional (perfil admin) | Dado um usuário sem token, Quando faz GET /relatorios/pedidos.csv, Então a API responde 401; com o token de cliente, Então responde 403; com o token da admin, Então responde 200 com o CSV | GET /relatorios/pedidos.csv nos três casos | não deu para rodar (11/12): sem conta da admin para o teste de 200 | |
| RQ16 | O cliente cria conta com nome, e-mail, telefone e senha, e entra com e-mail e senha | funcional (perfil cliente) | Dado um cadastro com telefone "(71) 99999-0000", Quando faz POST /auth/cadastro com aceitouPrivacidade true, Então a API responde 201 e grava o telefone como 71999990000 | POST /auth/cadastro com o telefone formatado | falhou (11/12): HTTP 400 "telefone inválido: DDD e número, só dígitos" | #__ |
| RQ18 | O cadastro pede consentimento (perfil cliente) | funcional (perfil cliente) | Dado um cadastro sem aceitouPrivacidade, Quando faz POST /auth/cadastro, Então a API responde 400 com "aceite o aviso de privacidade"; com "aceitouPrivacidade": true, Então responde 201 | npm test (cadastro sem privacidade) e requisições L1 e L3 do docs/requisicoes.md | passou (08/12, npm test; sem o aceite 400, com o aceite 201) | |
| NF01 | Senha guardada só como hash | não funcional | Dado um cadastro novo, Quando abro o data/usuarios.json, Então a senha digitada não aparece e o campo da senha começa com $2 | grep no data/usuarios.json após o cadastro | passou (11/12): senha não aparece em texto puro, hash começa com $2 | |
| NF02 | Nenhum segredo no repositório | não funcional | Dado o repositório no GitHub, Quando procuro por JWT_SEGREDO, Então só aparece o .env.example, sem valor real, e o .env está no .gitignore | busca no GitHub e abrir o .gitignore | não deu para rodar (11/12): não conferido nesta rodada | |
| NF04 | Valores em centavos inteiros | não funcional | Dado o data/pedidos.json, Quando abro um pedido, Então todos os valores são números inteiros (ex.: 4200) | grep no data/pedidos.json | passou (11/12): valores inteiros, como 4200 | |
| NF05 | As regras têm testes automáticos e o npm test passa | não funcional | Dado o repositório na main, Quando roda npm test, Então termina com fail 0 | npm test | passou (11/12): # fail 0 | |

## 3. Resumo
- Rodada de 11/12/2026 (validação final, sem Docker, npm run api na máquina local):
  - Passaram: 4 (RQ01, RQ14, NF01, NF04) e NF05 se confirmado
  - Falharam: 1 (RQ16, telefone formatado; issue #__)
  - Não deu para rodar: 3 (RQ12, RQ15, NF02; motivos na tabela)
- Rodada de 08/12/2026: passaram RQ03, RQ04, RQ05, RQ06, RQ07 e RQ18 (testes automáticos).
- Ficam para o servidor (09 a 11/12): RQ12, RQ15 e NF02, se a equipe tiver as contas e acesso ao GitHub.