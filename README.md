# Tech Store

Bem-vindo! Aqui vai um passo-a-passo claro para subir o projeto em desenvolvimento, fazer build de produção e entender os principais comandos/decisões técnicas.

## Pré-requisitos

* **Node.js** ≥ 18.18 (recomendado 20.x LTS)
* **npm** ≥ 9
* Sistema com **git** instalado

> Confirme as versões:

```bash
node -v
npm -v
```

## Clonar e instalar

```bash
git clone <git@github.com:heveprates/teste-stefanini.git>
cd ecommerce
npm i
```

> **Importante (Tailwind v4):** garantimos no `package.json` a instalação de:

* `tailwindcss@^4`
* `@tailwindcss/postcss@^4`
* `postcss@^8`

## Scripts úteis

* **Desenvolvimento** (Hot Reload + Turbopack):

  ```bash
  npm run dev
  ```

  App em: [http://localhost:3000](http://localhost:3000)

* **Build de produção**:

  ```bash
  npm run build
  ```

* **Start (produção)**:

  ```bash
  npm start
  ```

  (usa o build gerado em `.next/`)

* **Lint (Biome)**:

  ```bash
  npm run lint
  ```

* **Format (Biome)**:

  ```bash
  npm run format
  ```

## Variáveis de ambiente

Para chamadas internas (Server Components/SSR) o cliente HTTP usa uma base URL. Você **pode** definir:

```
# .env.local
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> Em dev, se não estiver definida, o client usa caminhos relativos no browser e `http://localhost:3000` no server.

## Estrutura principal

```
src/
  app/
    api/
      products/
        route.ts          # GET /api/products  (lista/busca/filtra)
        [id]/
          route.ts        # GET /api/products/:id
      cart/
        route.ts          # GET /api/cart (DTO hidratado)
        add/route.ts      # POST /api/cart/add
        remove/route.ts   # DELETE /api/cart/remove
        update/route.ts   # PUT /api/cart/update
    layout.tsx
    globals.css           # Tailwind v4 (@import "tailwindcss"; + @theme/@utility)
    page.tsx              # Home
  components/             # UI, shadcn, etc.
  contexts/
    CartContext.tsx       # Estado do carrinho no client
  lib/
    httpClient.ts         # apiRequest() genérico (GET/POST/PUT/DELETE + query/body)
    api.ts                # calls para /api/* (usa httpClient)
    cartRepository.ts     # persiste carrinho em cookie (server)
    cartAssembler.ts      # hidrata cart (mapeia productId → product)
    productsRepository.ts # array estático de produtos (fonte "mock")
  tools/
    formatMoney.ts        # util de formatação de moeda (exemplo)
  types/
    product.ts            # Tipos Product/Cart/CartItem
```

## Tailwind CSS (v4)

* O arquivo `src/app/globals.css` **deve** começar com:

  ```css
  @import "tailwindcss";
  ```
* Customizações com **`@theme`** (cores/breakpoints) e **`@utility`** (ex.: `.container`).
* `postcss.config.mjs` na raiz:

  ```js
  export default {
    plugins: {
      "@tailwindcss/postcss": {},
    },
  }
  ```

## shadcn/ui & Radix

* Componentes shadcn foram gerados e ajustados para Tailwind v4.
* **react-day-picker**: pinado para `^8` para compatibilidade com o `calendar.tsx` do shadcn (se usar o calendário).
  Se ver erro de `IconLeft`/`IconRight`, rode:

  ```bash
  npm i react-day-picker@^8
  ```

## Imagens remotas

Se usar `next/image` com URLs externas (`images.unsplash.com`, etc.), configure em `next.config.mjs`:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
```

## API — Endpoints

### Produtos

* **GET** `/api/products`

    * Query params opcionais: `q` (busca), `category` (filtro)
    * **200** → `Product[]`

* **GET** `/api/products/:id`

    * **200** → `Product`
    * **404** → `{ error: "Produto não encontrado" }`

### Carrinho (cookie HttpOnly)

* **GET** `/api/cart`

    * Retorna DTO **hidratado**: `{ items: [{ product, quantity }], subtotal, total }`

* **POST** `/api/cart/add`

    * Body: `{ id: string, quantity?: number }`
    * **201** → Carrinho atualizado (DTO)

* **PUT** `/api/cart/update`

    * Body: `{ id: string, quantity: number }` (`0` remove)
    * **200** → Carrinho atualizado (DTO)

* **DELETE** `/api/cart/remove`

    * Body: `{ id: string }`
    * **200** → Carrinho atualizado (DTO)

> Obs.: cookies no Next 16 são **assíncronos** — usamos `await cookies()` nos repositories/handlers.

## Frontend — padrões

* **Home**: carrega a lista de produtos uma vez (Server ou Client) e passa o objeto completo para `<ProductCard />`.
* **Links para produto**: use `prefetch={false}` quando não quiser prefetch:

  ```tsx
  <Link href={`/product/${p.id}`} prefetch={false}>...</Link>
  ```
* **CartDrawer**: consome **/api/cart** (já hidratado) e faz `add/update/remove` via endpoints do carrinho.

## Rodando localmente

```bash
# 1) instalar
npm i

# 2) dev
npm run dev
# http://localhost:3000

# (opcional) testar build de produção
npm run build
npm start
```

## Problemas comuns & soluções

* **`CssSyntaxError: Can't resolve 'tailwindcss'`** ao buildar:
  Tailwind v4 não instalado/configurado. Instale e configure `@tailwindcss/postcss` e garanta `@import "tailwindcss";` no `globals.css`.

* **Requisições duplicadas em dev**:
  React Strict Mode duplica efeitos no `npm run dev`. Teste em produção (`build + start`).
  Para evitar prefetch da página de produto na Home, use `prefetch={false}` no `Link` ou bloqueie prefetch no handler via headers.

* **`cookies()` deve ser awaited (Next 16)**:
  Use `const store = await cookies();` em repositories/handlers.

* **`react-day-picker` tipo `IconLeft` inexistente**:
  Pinar `react-day-picker@^8` (ou atualizar o componente para a API nova).

