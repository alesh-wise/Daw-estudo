# DAW — Food Store 🛒

<p>
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express"/>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite"/>
</p>

> **Repositório de estudo.** Este projeto é uma réplica do repositório desenvolvido nas aulas de laboratório da cadeira de **Desenvolvimento de Aplicações Web (DAW)** da Universidade do Algarve. Contém apenas a versão final do projeto, correspondente ao último laboratório (**Lab 10**), que refiz por conta própria como método de estudo, adaptando o tema do catálogo de livros das aulas para um catálogo de produtos de supermercado.

## Sobre o projeto

Aplicação full-stack para gerir o catálogo de uma loja alimentar:

- **Frontend** em React 19 + TypeScript, servido pelo Vite, com navegação SPA através do [React Router](https://reactrouter.com/).
- **Backend** em Node.js + Express 5 com uma API REST de produtos (CRUD).
- **Autenticação** com JWT, passwords guardadas com *hash* bcrypt e autorização por papel (`admin` / `customer`).
- **Persistência** em ficheiro com [NeDB](https://github.com/seald/nedb) (`products.db` e `users.db`), através de um padrão *Repository*.
- **Validação** do corpo dos pedidos com JSON Schema ([Ajv](https://ajv.js.org/)) num middleware reutilizável.
- **Notificações em tempo real** com *Server-Sent Events* (SSE): de 5 em 5 segundos o servidor simula a venda de um produto.
- **Tipos partilhados** entre frontend e backend em `shared/types.ts`.
- **Monorepo** com *npm workspaces*.

## Páginas

| Caminho | Página | Acesso |
| --- | --- | --- |
| `/` | Catálogo, com pesquisa por nome, filtro por categoria e contador do carrinho | público |
| `/products/:id` | Detalhe de um produto | público |
| `/login` | Início de sessão | público |
| `/admin` | Formulário de criação de produtos | exige sessão iniciada; caso contrário redireciona para `/login` |

## Conceitos praticados

| Tema | Onde |
| --- | --- |
| Rotas SPA, `useParams`, `useNavigate` | `frontend/src/App.tsx`, `frontend/src/pages/` |
| Rotas protegidas | `frontend/src/components/ProtectedRoute.tsx` |
| Componentes, *props*, `useState` e `useEffect` | `frontend/src/components/` |
| Sessão guardada em `localStorage` | `frontend/src/App.tsx` |
| Rotas REST e códigos HTTP | `backend/src/features/products/products.routes.ts` |
| Registo e login com bcrypt e JWT | `backend/src/features/auth/auth.routes.ts` |
| Middlewares de autenticação e de papel | `backend/src/middlewares/auth.middleware.ts` |
| Validação com JSON Schema | `products.schema.ts`, `validation.middleware.ts` |
| Padrão Repository e callbacks → Promises | `products.repository.ts`, `users.repository.ts` |
| Server-Sent Events | rota `GET /api/events` |

## Estrutura

```
.
├── backend/
│   └── src/
│       ├── app.ts                      # configuração do Express e middlewares
│       ├── server.ts                   # arranque do servidor (porta 3000)
│       ├── middlewares/
│       │   ├── auth.middleware.ts      # verificação do JWT e do papel
│       │   └── validation.middleware.ts
│       └── features/
│           ├── auth/auth.routes.ts     # registo e login
│           ├── products/               # rotas, repositório e JSON Schema
│           └── users/users.repository.ts
├── frontend/
│   ├── index.html
│   ├── vite.config.ts                  # proxy de /api para o backend
│   └── src/
│       ├── main.tsx
│       ├── App.tsx                     # rotas e estado da sessão
│       ├── components/                 # Header, Navbar, ProductCard, ProductForm...
│       └── pages/                      # Catalog, Product, Login e Admin
├── shared/
│   └── types.ts                        # Product, ProductCategory, UserRole, Order...
└── package.json                        # workspaces e scripts globais
```

## Como correr

### Requisitos

- [Node.js](https://nodejs.org/) 20 ou superior
- npm (vem com o Node.js)

### 1. Clonar e instalar

```bash
git clone https://github.com/alesh-wise/Daw-estudo.git
cd Daw-estudo
npm install
```

O `npm install` na raiz instala as dependências do backend e do frontend de uma só vez (npm workspaces).

### 2. Arrancar em modo de desenvolvimento

Backend e frontend ao mesmo tempo:

```bash
npm run dev
```

Ou cada um num terminal:

```bash
npm run dev:backend    # API em http://localhost:3000 (recarrega ao guardar, via tsx watch)
npm run dev:frontend   # Vite em http://localhost:5173
```

Abre http://localhost:5173 no browser.

### 3. Compilar

```bash
npm run build
```

> As bases de dados `products.db` (com três produtos de exemplo) e `users.db` são criadas automaticamente na pasta `backend/` no primeiro arranque e estão no `.gitignore`. Para recomeçar do zero, basta apagá-las.

### Variáveis de ambiente

| Variável | Descrição |
| --- | --- |
| `JWT_SECRET` | Chave usada para assinar e verificar os tokens. Deve ser definida: os valores por omissão da rota de login e do middleware são diferentes (ver *Pontos em aberto*). |

## API

URL base: `http://localhost:3000/api`

| Método | Endpoint | Descrição | Acesso | Respostas |
| --- | --- | --- | --- | --- |
| `GET` | `/products` | Lista todos os produtos | público | 200, 500 |
| `GET` | `/products/:id` | Obtém um produto | público | 200, 404, 500 |
| `POST` | `/products` | Cria um produto | admin | 201, 400, 401, 403, 500 |
| `PUT` | `/products/:id` | Atualiza um produto | admin | 200, 400, 401, 403, 404, 500 |
| `DELETE` | `/products/:id` | Remove um produto | admin | 204, 401, 403, 404, 500 |
| `GET` | `/events` | Stream SSE de notificações de vendas | público | 200 |
| `POST` | `/auth/auth/register` | Regista um utilizador (ver *Pontos em aberto*) | público | 201, 400 |
| `POST` | `/auth/auth/login` | Devolve um JWT válido durante 15 minutos (ver *Pontos em aberto*) | público | 200, 401, 500 |

Os endpoints de admin exigem o cabeçalho `Authorization: Bearer <token>`.

Qualquer outro caminho em `/api/*` devolve `404 { "message": "Endpoint não encontrado" }`.

### Modelo de produto

```json
{
  "name": "Leite meio-gordo",
  "supplier": "Mimosa",
  "price": 0.89,
  "stock": 120,
  "category": 2,
  "description": "Pacote de 1 L"
}
```

| Campo | Tipo | Regras |
| --- | --- | --- |
| `name` | string | obrigatório, pelo menos 1 caráter |
| `supplier` | string | obrigatório, pelo menos 1 caráter |
| `price` | number | obrigatório, maior que 0 |
| `stock` | integer | obrigatório, maior ou igual a 0 |
| `category` | integer | obrigatório: `0` = Alcoholic, `1` = NonAlcoholic, `2` = Fresh, `3` = Frozen, `4` = Pantry, `5` = PrePreparedMeals |
| `description` | string | opcional |

O `id` é gerado pelo servidor. Campos a mais são rejeitados (`additionalProperties: false`).

### Exemplos com `curl`

```bash
# Listar produtos
curl http://localhost:3000/api/products

# Obter um produto pelo id
curl http://localhost:3000/api/products/pdt-001

# Criar um produto (exige um token de admin)
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"name":"Leite meio-gordo","supplier":"Mimosa","price":0.89,"stock":120,"category":2}'

# Remover um produto (exige um token de admin)
curl -X DELETE http://localhost:3000/api/products/<id> \
  -H "Authorization: Bearer <token>"

# Ouvir as notificações em tempo real (Ctrl+C para sair)
curl -N http://localhost:3000/api/events
```

Um corpo inválido devolve `400` com a lista de erros do Ajv.

## Pontos em aberto

Como é um repositório de estudo, ficaram algumas coisas por acabar. As cinco primeiras impedem, para já, o início de sessão e a criação de produtos:

- A página `/login` não abre: os `<input>` têm conteúdo entre as etiquetas, o que o React não permite.
- As rotas de autenticação ficam em `/api/auth/auth/...` (prefixo repetido), mas o frontend chama `/api/auth/login`.
- O registo nunca responde: falta um `await` em `usersRepository.getByEmail`, por isso nenhuma conta é criada.
- Sem `JWT_SECRET` definido, o login assina os tokens com uma chave e o middleware verifica-os com outra.
- O `AdminPage` envia o texto literal `${authToken}` em vez do token (usa plicas em vez de *template literal*).
- O registo aceita o `role` enviado pelo cliente, ou seja, qualquer pessoa se poderia registar como `admin`.
- O feed SSE ainda não é mostrado no frontend; só se vê com `curl`.
- O `npm run build` do backend e do frontend gera os ficheiros `.js` ao lado do código-fonte, porque falta o `outDir`/`noEmit` nos `tsconfig.json`.

## Autor

**Alexandre Guerreiro**: estudante de Engenharia Informática na Universidade do Algarve ([@alesh-wise](https://github.com/alesh-wise)).
