# LGPD no Delivery

Equipe E7 - versão de 03/12/2026

## 1. Os dados pessoais que o sistema guarda

| Dado | Onde fica | Para quê | Base legal | Quem vê | Até quando |
|---|---|---|---|---|---|
| e-mail | data/usuarios.json | entrar no sistema (login) | execução do contrato | o próprio cliente | enquanto a conta existir |
| nome (da conta) | data/usuarios.json | identificar o cliente | execução do contrato | o próprio cliente | enquanto a conta existir |
| telefone (opcional) | data/usuarios.json | contato sobre a entrega | consentimento do cliente | o próprio cliente | enquanto a conta existir |
| senha (só o hash) | data/usuarios.json | provar quem é no login | execução do contrato | ninguém (o hash nunca sai da API) | enquanto a conta existir |
| nome do cliente (no pedido) | data/pedidos.json e data/relatorio-pedidos.csv | saber para quem é o pedido | execução do contrato | o dono do pedido, a cozinha e a admin | 12 meses após a entrega (sugestão) |
| bairro | data/pedidos.json e data/relatorio-pedidos.csv | fazer a entrega | execução do contrato | o dono do pedido, a cozinha e a admin | 12 meses após a entrega (sugestão) |
| usuarioId (dono do pedido) | data/pedidos.json | o cliente ver só os pedidos dele | execução do contrato | o sistema | 12 meses após a entrega (sugestão) |

O sistema não guarda endereço completo nem CPF: só o bairro. O relatório
CSV da admin não leva e-mail nem telefone.

## 2. O que a equipe pode deixar de guardar

- **Telefone:** nenhuma função do código usa o telefone hoje; ele só fica
  guardado. Sem finalidade, não se guarda. A equipe pode parar de pedir
  o telefone até existir um uso real (por exemplo, avisar o cliente sobre
  a entrega), e quem já cadastrou pode ter o dado apagado.
- **Pedidos antigos:** o data/pedidos.json guarda nome e bairro sem prazo
  para sair. A equipe propõe definir um prazo (12 meses após a entrega) e
  depois disso apagar o nome do cliente ou anonimizar o pedido, mantendo
  só o total e a data para a contabilidade.
- **Nome repetido:** o nome aparece na conta e de novo no pedido, digitado
  à parte. Como o pedido já tem o usuarioId, a equipe pode avaliar usar
  o nome da conta e guardar o nome só uma vez.
- **Relatório CSV:** já leva só o necessário (id, data, cliente, bairro,
  total e status). A contadora precisa do valor de cada pedido, não do
  contato do cliente.

## 3. Como o cliente pede para ver, corrigir ou apagar os dados dele

- **Ver:** logado, o cliente consulta os próprios dados em GET /auth/eu
  e os próprios pedidos em GET /pedidos/meus. Um cliente não consegue ver
  o pedido de outro (403).
- **Corrigir e apagar:** hoje não existe rota para isso. O cliente pede
  à Dona Ju (a controladora), que altera ou apaga os dados no sistema
  depois de confirmar quem está pedindo.
- **Melhoria futura:** criar rotas para o cliente corrigir os dados da
  própria conta e pedir a exclusão dela, sem depender de pedido manual.

## 4. O que nunca sai do sistema

- Prints de tela, planilhas e conversas de WhatsApp com nome, e-mail,
  telefone ou bairro de clientes não circulam fora da equipe.
- A pasta data/ (usuarios.json, pedidos.json e o relatório CSV) fica fora
  do Git e nunca vai para o GitHub.
- O .env, com o segredo do token, nunca vai para o Git. Só o .env.example,
  sem valor de verdade.
- A senha nunca é guardada em texto: só o hash. Senha de exemplo não vai
  em guia, issue nem README.
- Isso se liga à seção 5 da política de segurança da equipe.
