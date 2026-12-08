# Plano de validação - Delivery Baiano (equipe E7)

## 1. Como a equipe valida
- Verificação: o npm test confere se o código faz o que foi especificado.
- Validação: cada requisito abaixo é conferido do jeito que a Dona Ju e os clientes vão usar o sistema.
- Rodado em: __/12/2026, por: ____________

## 2. Matriz de rastreabilidade

| ID | Requisito | Tipo | Critério de aceite | Como conferir | Resultado | Issue |
|---|---|---|---|---|---|---|
| RQ01 | O cardápio mostra cada prato com nome, descrição e preço em reais | funcional | Dado o servidor no ar, Quando faço GET /produtos, Então a API responde 200 com os 5 pratos ativos, cada um com nome e preço | requisição 1 do docs/requisicoes.md | | |
| RQ03 | Só entrega nos bairros atendidos | funcional | Dado um pedido com 1 Bobó de camarão para Liberdade às 13h, Quando é enviado, Então a API responde 400 com "não entregamos em Liberdade" | npm test (cenário 5) e requisição 5 do docs/requisicoes.md | | |
| RQ04 | Pedido fora do horário das 11h às 22h é recusado | funcional | Dado 1 Moqueca de peixe para Itapuã, Quando o pedido é feito às 22h em ponto, Então a API responde 400 com "pedidos só das 11h às 22h" | npm test (cenário 4) | | |
| RQ05 | Total = itens, menos o desconto, mais a taxa do bairro | funcional | Dado 3 Acarajés (R$ 36,00) para a Barra às 12h, sem cupom, Quando o pedido é feito, Então a API responde 201 com total R$ 42,00 | requisição 4 do docs/requisicoes.md e npm test (cenário 1) | | |
| RQ06 | Pedido com menos de R$ 30,00 em itens é recusado | funcional | Dado um cliente logado, no horário, Quando ele pede 1 Acarajé e 1 Cocada (R$ 18,00) para a Barra, Então a API responde 400 com "abaixo do mínimo" e o pedido não é gravado | npm test (cenário 3) e um POST /pedidos com esses itens e o token de cliente | | |
| RQ07 | PRIMEIRA10 dá 10% nos itens, só na primeira compra | funcional | Dado subtotal de R$ 30,00, Quando usa PRIMEIRA10 na primeira compra, Então o desconto é R$ 3,00; na segunda compra, Então o desconto é R$ 0,00 | npm test (teste do PRIMEIRA10) | | |
| RQ12 | A cozinha vê a fila de pedidos, do mais antigo para o mais novo | funcional (perfil cozinha) | Dado um usuário com perfil cozinha logado, Quando faz GET /pedidos, Então a API responde 200 com a lista, o pedido mais antigo primeiro; com o token de cliente, Então responde 403 | npm test (cliente pedindo a fila, 403) e GET /pedidos com o token da cozinha | | |
| RQ14 | Só a administradora cadastra, altera e desativa pratos | funcional (perfil admin) | Dado um cliente logado, Quando faz POST /produtos para cadastrar um prato, Então a API responde 403 e o prato não é criado; com o token da admin, Então responde 201 | POST /produtos com o token de cliente e depois com o da admin | | |
| RQ15 | A administradora baixa os pedidos em planilha (CSV) | funcional (perfil admin) | Dado um usuário sem token, Quando faz GET /relatorios/pedidos.csv, Então a API responde 401; com o token de cliente, Então responde 403; com o token da admin, Então responde 200 com o arquivo CSV dos pedidos | GET /relatorios/pedidos.csv sem token, com o token de cliente e com o token da admin | | |
| RQ18 | O cadastro pede consentimento (perfil cliente) | funcional (perfil cliente) | Dado um cadastro sem aceitouPrivacidade, Quando faz POST /auth/cadastro, Então a API responde 400 com "aceite o aviso de privacidade"; com "aceitouPrivacidade": true, Então responde 201 | npm test (cadastro sem privacidade) e requisições L1 e L3 do docs/requisicoes.md | | |
| NF01 | Senha guardada só como hash | não funcional | Dado um cadastro novo, Quando abro o data/usuarios.json, Então a senha digitada não aparece e o campo da senha começa com $2 | cadastrar pelo POST /auth/cadastro e abrir o data/usuarios.json | | |
| NF02 | Nenhum segredo no repositório | não funcional | Dado o repositório no GitHub, Quando procuro por JWT_SEGREDO, Então só aparece o .env.example, sem valor real, e o .env está no .gitignore | busca no GitHub e abrir o .gitignore | | |
| NF04 | Valores em centavos inteiros | não funcional | Dado o data/pedidos.json, Quando abro um pedido, Então todos os valores são números inteiros (ex.: 4200) | abrir o data/pedidos.json | | |
| NF05 | As regras têm testes automáticos e o npm test passa | não funcional | Dado o repositório na main, Quando roda npm test, Então termina com fail 0 | npm test | | |

## 3. Resumo
- Passaram: __ de __
- Falharam: __ (issues: #__ )
- Ficam para o servidor (09 a 11/12): __
