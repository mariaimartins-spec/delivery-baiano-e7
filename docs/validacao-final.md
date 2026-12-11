# Validação final - Delivery Baiano (equipe E7)

- Versão: v1.1.0 (commit <7 primeiros caracteres do commit testado>)
- Data e hora: 11/12/2026, <hora em que rodou>
- Ambiente: npm run api neste computador (sem Docker, sem HTTPS)
- Quem rodou: Maria Paula

| ID | Requisito | Resultado | Evidência | Issue |
|---|---|---|---|---|
| RQ01 | Cardápio com 5 pratos | passou | HTTP/1.1 200, <colar o início da resposta> | |
| RQ16 | Cadastro com telefone formatado | falhou | HTTP 400: "telefone inválido: DDD e número, só dígitos" | #__ |
| RQ16b | Cadastro com telefone só com dígitos | <passou ou falhou> | <status e mensagem> | |
| RQ14 | Cliente não cria prato (403) e admin cria (201) | <passou, falhou ou não deu para rodar> | <status de cada chamada> | |
| NF01 | Senha guardada como hash | passou | grep no data/usuarios.json: senha não aparece em texto puro, hash começa com $2 | |
| NF04 | Valores em centavos inteiros | passou | grep no data/pedidos.json: valores como 4200 | |
| NF05 | npm test com fail 0 | <passou ou falhou> | <linha # fail que apareceu> | <#__ se falhou> |
| RQ12 | Fila da cozinha | não deu para rodar | sem conta da cozinha (src/criar-usuario.js não está na máquina) | |
| RQ15 | Relatório CSV só para admin | não deu para rodar | sem conta da admin para o teste de 200 | |
| NF02 | Nenhum segredo no repositório | não deu para rodar | não conferido nesta rodada | |

## Resumo

Hoje rodei a API na máquina local e conferi os requisitos que dá para testar sem Docker. <Quantos passaram e quantos falharam>. O cadastro com telefone formatado falhou com 400, e a issue <#__> foi aberta. <Escreva o que aconteceu com o teste de RQ14 e NF05>. RQ12, RQ15 e NF02 ficam para o servidor ou para a equipe, porque não tenho a conta de cozinha nem a de admin nesta máquina.