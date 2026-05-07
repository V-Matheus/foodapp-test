# Resolução dos bugs:

## BUG 1: Seleção de itens estava criando produtos repetidos e não aumentando a quantidade
- Onde está?
  Contexts/CartContext.tsx linhas 21 a 23

- O que você viu de errado?
  Ao adicionar o produto no carrinho, os produtos estavam sendo duplicados. 
  Funcionalidade esperada: Ao adicionar o mesmo produto, deveria aumentar a quantidade de itens

- Por que acontece?
  Metodo `addItem` não tinha a tratativa de adição de quantidade para o memso produto

- O que você fez para corrigir?
  Verificar se o item que foi adicionado no carrinho já existe, se sim chamar o método `updateQuantity` para aumentar a quantidade

## BUG 2: Preço total
- Onde está?
  Contexts/CartContext.tsx linhas 46

- O que você viu de errado?
  Ao analisar o total do valor da compra percebemos que está destoante do valor real 

- Por que acontece?
  O calculo do total não estava levando em consideração a quantidade de itens para o total, levava em consideração apenas o preço do item do carrinho

- O que você fez para corrigir?
  Precisa multiplicar o preço dos itens do carrinho pelo sua quantidade para contabilizar todos os items

## BUG 3: Carrinho não é limpo após finalizar o pedido
- Onde está?
  app/checkout/page.tsx linha 63

- O que você viu de errado?
  Após finalizar um pedido com sucesso e ser redirecionado para a tela de confirmação, ao voltar para o cardápio e abrir o carrinho os itens do pedido anterior continuavam lá.
  Funcionalidade esperada: Ao finalizar o pedido, o carrinho deve ser esvaziado para que o próximo pedido comece do zero.

- Por que acontece?
  O `handleSubmit` do checkout chamava `router.push` direto após receber a resposta do pedido, sem nunca chamar `clearCart` do contexto do carrinho.

- O que você fez para corrigir?
  Importar `clearCart` do `useCart` e invocá-lo logo após a confirmação do pedido (antes do `router.push`), garantindo que o estado do carrinho seja zerado antes de navegar para a tela de sucesso.

# Oque pode melhorar:

## Persistencia do carrinho

Ao atualizar a página o dados do carrinho são perdidos, comportamento esperado pois a api não suporta persistência, mas pode ser salvo pelo lado do cliente via localStorage, o que serve para essa aplicação ou se precisasse guardar muitos dados via client side iria para uma estratégia de banco de dados como IndexedDB. (Feito)

## Organização do código

Falta pasta responsável para comunicação com a api, como `services` ou `lib` a chamada para cadastrar um pedido está sendo feito diretamente na página, misturando as responsabilidades e não tornando o código escalável

## Desempenho e segurança

Como o projeto utiliza o NextJs vejo que poderia utilizar estratégias de SSR para as requisições. Praticamente todas as páginaas e componentes estão utilizando a flag na primeira linha `use client` não utilizando as vantagens do SSR na qual poderia melhorar o desempenho enviando menos arquivos ao bundle e a segurança escondendo as chamadas para a API.

CartContext re-renderiza tudo que consome o hook a cada mudança (mesmo componentes que só leem itemCount, como CartHeaderButton, re-renderizam quando o items muda). Em escala, dividir em contextos menores ou usar Zustand/Jotai com seletores.

next/image não é usado — produtos usam emoji, mas se virassem fotos reais, o componente otimizado é essencial (lazy + responsive).

## Qualidade de código

É essencial que todo o projeto tenha uma boa estrutura de testes, unitários de integração e e2e. Ex: Jest, Vitest, Cypress, Playground

Documentação também é essencial, principalmente em projetos que podem crescer rápido. Ex: Storybook

## UX

Sem botão "remover item" explícito no carrinho, só dá pra remover diminuindo a quantidade até 0. Uma lixeira melhora a descoberta.

Validação de formulário fraca, só required HTML. CEP/endereço sem validação de formato. Para forms maiores, react-hook-form + zod resolve formato e tipos.

Tratamento de erro genérico — handleSubmit captura tudo num string, sem distinguir 4xx de 5xx, sem retry automático em rede instável, sem timeout de fetch

Falta de Suspense no carregamentos dos componentes, a falta dessse componente do react faz com que não apareça nada na tela enquanto os itens não são carregados, sem indicativos de loading, para esse caso funciona pois está salvo em memória, mas em um projeto real seria uma chamada de API que pode demorar a responder, ter o feedback de loading ou skeleton é muito importante. 

Falta responsividade, nas tela de checkout os elementos estão expandindo além do container, criando um scroll lateral, o layout precisas se ajustar a telas menores

Ao adicionar item no carrinho não tem indicativo que o botão foi clicado, deveria ter um estilo diferente ao clicar para confirmar visualmente o click. 

## Novos casos de uso

O tempo de entrega foi estimado de 30 à 40 minutos, seria interessante enviar uma notificação no navegador quando esse tempo passasse

Tela de acompanhamento do pedido, status fica em "confirmed" sem feedback de "em preparo / saiu pra entrega". Caso de uso para SSE/WebSocket.