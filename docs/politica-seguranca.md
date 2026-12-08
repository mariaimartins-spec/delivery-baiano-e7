# Política de segurança - Delivery Baiano (equipe 7)

## Senhas
- As senhas são guardadas só como hash bcrypt. (conferir em src/services/authService.js)

## Segredos
- O segredo que assina o token fica no .env, fora do Git. O .env.example mostra só os nomes.

## Perfis e acesso
- Perfis: cliente, cozinha e admin.
- Cada rota diz quais perfis podem usá-la (src/rotas/).
- Resposta sem token: 401. Perfil sem permissão: 403.

## Entrada de dados
- O corpo das requisições é conferido antes do controller (src/middlewares/validar.js).

## Registro de acesso
- Se a equipe registra o acesso às rotas protegidas, descreva aqui: usuário, ação, rota e IP.
  Se não registra, escreva "não implementado" e abra uma issue.