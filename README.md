# Matriz do destino e tarot

Site em Nuxt 4 com cálculo da matriz do destino e agendamento de leituras.

## Rodar no computador

Precisa do Node 22.22.3 ou mais novo (ou Node 24.15 em diante).

```sh
npm install
npm run dev
```

Depois abra http://localhost:3000.

## Ligar o botão de agendar

Copie `.env.example` para `.env` e coloque o WhatsApp com código do país e DDD, só números:

```env
NUXT_PUBLIC_WHATSAPP=5521900000000
```

## Cadastro dos clientes

Os cadastros ficam no arquivo `.data/clientes.db`, que é criado sozinho. Ele tem dados pessoais: faça cópia de segurança e nunca envie para o GitHub.

Na hora de publicar, escolha uma hospedagem com Node e disco permanente. Para mudar o lugar do arquivo, use `NUXT_BANCO` no `.env`.

Se a hospedagem colocar um proxy na frente do site, o que é o mais comum, use também `NUXT_PROXY=true`. Assim o limite de tentativas conta cada visitante separado.

## Conferir o código

O projeto usa as regras de [@dethdkn/ox-config](https://github.com/dethdkn/ox-config).

```sh
npm run lint
npm run fmt:fix
```

## Onde mexer

- `app/pages/entrar.vue` e `app/pages/conta.vue`: cadastro, entrada e página do cliente
- `server`: guarda os cadastros e confere a senha
- `shared/utils/cliente.ts`: regras de cada campo
- `app/pages/index.vue`: monta a página
- `app/components`: as partes do site
- `app/data/baralhos.ts`: baralhos, métodos e textos das tiragens
- `app/data/arcanos.ts`: nomes e imagens dos 22 arcanos
- `app/utils/matriz.ts`: a conta da matriz
- `public/cartas` e `public/arte`: imagens
