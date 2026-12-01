# Política de segurança do Delivery

## 1. Objetivo

Proteger os dados dos clientes e o funcionamento do Delivery, seguindo as cinco perguntas: confidencialidade, integridade, disponibilidade, autenticidade e não repúdio.

## 2. Perfis e permissões

- Existem quatro perfis: visitante (sem login), cliente, cozinha e admin (Dona Ju).
- No banco, o campo `perfil` só aceita `cliente`, `cozinha` ou `admin`.
- Quem se cadastra no site nasce com o perfil `cliente`.
- O perfil `admin` só é dado pela Dona Ju, nunca pelo cadastro do site.
- Cada perfil acessa apenas o que está em `docs/matriz-permissoes.md`.
- Sem login a resposta é 401; com login mas sem permissão, 403.
- O cliente só vê os próprios pedidos.
- A conta admin não é usada para tarefas do dia a dia.

## 3. Senhas

- Senha com no mínimo 8 caracteres.
- A senha é guardada só como hash (`senha_hash`), nunca como texto.
- Senhas fracas como `123456` são recusadas.
- Senha nunca é enviada por mensagem nem escrita no código.

## 4. Segredos (.env, nunca no Git)

- Senha do banco e chaves ficam no arquivo `.env`.
- O `.env` está no `.gitignore` e nunca vai para o GitHub.
- O repositório tem um `.env.example` só com os nomes das variáveis, sem valores.
- Se um segredo for para o GitHub, a senha é trocada na hora.
- A API usa um usuário do banco que lê e grava as tabelas do Delivery, e não é dono do banco inteiro.

## 5. Dados dos clientes

- Telefone e endereço só aparecem para a cozinha e para a Dona Ju.
- O cadastro guarda se o cliente deu consentimento (`consentimento_lgpd`).
- Prints da fila de pedidos não são compartilhados fora da equipe.
- Mensagens de erro da API não mostram detalhes do banco.

## 6. Cópias de segurança

- Cópia do banco todo dia, em um lugar diferente do servidor.
- Uma restauração de teste é feita uma vez por mês.

## 7. Se algo der errado

- Quem perceber o problema avisa a equipe e a Dona Ju na hora.
- Senha vazada: trocar a senha e revisar os acessos no mesmo dia.
- O que aconteceu, quando e quem resolveu é registrado.

## 8. Quem revisa e quando

- A equipe revisa esta política ao fim de cada sprint.
- Mudanças nela entram por pull request, revisado por outra pessoa da equipe.