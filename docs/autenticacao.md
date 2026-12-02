# Autenticação no Delivery

## 1. Qual a diferença entre hash e criptografia?

Criptografia embaralha o texto com uma chave, e quem tem a chave consegue
desembaralhar de volta. Hash tira uma "impressão digital" do texto e não tem
volta: a partir do hash não dá para descobrir o texto original. Criptografia é
usada quando alguém precisa ler depois (como no https). Hash é usado quando só
precisamos conferir (como na senha).

## 2. Por que a senha não fica guardada como texto, nem criptografada?

Como texto, quem pegar o arquivo de usuários fica com a senha de todo mundo, e
muita gente usa a mesma senha no e-mail e nas redes sociais. Criptografada
também não serve, porque criptografia tem volta: se alguém pegar a chave, abre
todas as senhas de uma vez. A senha não precisa ser lida de novo, só conferida,
então guardamos só o hash (`senhaHash`).

## 3. O que o salt resolve?

Sem salt, a mesma senha sempre dá o mesmo hash. Assim, existem listas prontas
com o hash das senhas mais usadas, e duas pessoas com a mesma senha ficam com o
mesmo hash. O salt é um pedaço aleatório misturado à senha antes do hash: a
mesma senha vira hashes diferentes e a lista pronta não serve mais. O bcrypt já
guarda o salt dentro do próprio hash, por isso o `compare` consegue conferir.

## 4. O que vai e o que nunca vai dentro do token?

Vai o `id` e o `perfil` do usuário, e o token também leva a data em que foi
criado e a data de validade (2 horas). Nunca vai senha, telefone, endereço ou
qualquer dado pessoal, porque o conteúdo do token não é segredo: qualquer
pessoa consegue ler. O que protege é a assinatura (se alguém trocar `cliente`
por `admin`, a API responde 401) e a validade curta.

## 5. Por que o login não diz se você errou o e-mail ou a senha?

Se a mensagem dissesse "e-mail não encontrado", qualquer pessoa poderia testar
e-mails até descobrir quais têm conta no Delivery, e depois tentar adivinhar a
senha só dessas contas. Com a mensagem única, "e-mail ou senha inválidos", quem
tenta entrar não ganha nenhuma pista.