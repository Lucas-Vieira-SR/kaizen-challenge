# IA_LOG

## Contexto

Meu uso de IA foi puro companheirismo. Sou estudante de TI há mais ou menos 1 ano e estou começando a entrar no React agora. Também foi a primeira vez que eu de fato programei em TypeScript, então precisei de bastante ajuda com sintaxe e estrutura, porque é bem diferente do que eu estava acostumado.

Com a IA me auxiliando no decorrer do projeto, fui conseguindo tirar minhas dúvidas com bastante fluidez e entender melhor o que eu estava fazendo.

## Como usei IA
Utilizei a IA para montar um plano geral do projeto, com foco primeiro nas partes eliminatórias do desafio Usei esse planejamento para separar o desenvolvimento em pequenas tasks e commits menores deixando o processo mais prático, rápido e organizado, principalmente para mim que ainda sou iniciante em várias das tecnologias usadas.

Eu tive muitos problemas com os testes, e a lógica foi a parte mais complexa do projeto. Também era a parte eliminatória, então a maior parte dos pedidos veio daí.

Por exemplo, pedi ajuda para entender como funcionava a questão dos ticks no jogo e como fazer a produção continuar quando a aba estivesse minimizada ou em background

Também nunca havia utilizado nada parecido com o Vitest então precisei de muita ajuda para entender como criar e rodar os testes.

De resto os pedidos foram mais relacionados a auxílio com sintaxe, ajuda para instalar e configurar o Vitest e o coverage Também pedi ajuda com nomes de commit, revisão do README e separação de arquivos.

## O que eu aceitei e adaptei

Tive alguns erros relacionados ao uso da IA e ao modo de fazer as coisas. Por exemplo, quando tive um problema com o Vitest e o localStorage demorou ate eu pesquisar e descobrir que tinha que configurar o jsdom para simular recursos do navegador. 

Também tive problemas com imports e estados, mas esses foram mais simples de detectar e resolver.

Na UI tive problemas com cards quebrados que precisaram de adaptação Como fiz o CSS com auxílio da IA, também precisei corrigir várias partes, como centralização, espaçamento e botões.

Fui implementando por partes, testando, vendo os erros e ajustando conforme o projeto ia avançando.

## Decisões

Tive que buscar algumas outras soluções quando a IA me alertou sobre certos problemas. Por exemplo, o game loop não poderia depender de um `setInterval` simples, então fui entendendo melhor a ideia de calcular o tempo real passado até chegar no uso de `Date.now()` e `deltaMs`.

Também foi necessário ir testando as funções e adaptando os testes conforme novas funções e alterações iam sendo criadas na aplicação.

Entendi que deixar a engine em `src/game` ajudou bastante, porque a lógica ficou separada da tela. Isso facilitou os testes e deixou o `App.tsx` mais focado na interface.

Também entendi melhor a importância de evitar `any` e `as any`, porque isso tiraria parte da segurança do TypeScript e também era uma regra proibida no desafio.

## Final

No fim, os testes estão passando, a cobertura está alta e o projeto está funcionando.

Independente do que acontecer, foi um aprendizado gigantesco e um baita desafio ter que correr atrás dessas tecnologias que até pouco tempo eu nem entendia direito. Ainda estou aprendendo cada uma delas para conseguir fazer melhor em outras oportunidades.

Foi uma chance de usar coisas novas e algumas praticamente desconhecidas para mim, como TypeScript, Vitest e testes com cobertura.
