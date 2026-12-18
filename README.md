# chezTicket Front

Interface web da plataforma **chezTicket**, desenvolvida com React, TypeScript e Vite.

O projeto permite explorar eventos publicados, visualizar sessões e tipos de ingresso, criar
contas, fazer login, criar eventos e realizar compras.

## Pré-requisitos

- Node.js 20.19+ ou 22.12+
- npm
- Docker Desktop
- Repositório do back-end disponível em um diretório irmão chamado `chezTicket`

## Subir o projeto completo

Os dois repositórios devem estar lado a lado:

```text
workspace/
├── chezTicket/
└── chezTicket-Front/
```

### 1. Subir o back-end

Na raiz do repositório `chezTicket`:

```bash
cd ../chezTicket
cp .env.example .env
docker compose up --build
```

O Docker sobe MariaDB, API Spring Boot e Adminer. Na primeira execução, aguarde o banco ficar
saudável e o backend finalizar o Flyway.

| Serviço | Endereço | Uso |
|---|---|---|
| API | http://localhost:8081 | Back-end Spring Boot |
| Swagger | http://localhost:8081/swagger-ui.html | Testar os endpoints |
| Health | http://localhost:8081/actuator/health | Verificar se a API está pronta |
| MariaDB | `localhost:8080` | Banco de dados |
| Adminer | http://localhost:8090 | Interface web do banco |

Para parar os containers sem apagar os dados:

```bash
docker compose down
```

Para parar e apagar o banco e os uploads persistidos:

```bash
docker compose down -v
```

Mais detalhes e exemplos da API estão no README do back-end.

### 2. Configurar o front-end

Volte para o diretório do front-end:

```bash
cd ../chezTicket-Front
cp .env.example .env
npm install
```

A configuração padrão usa o proxy do Vite para acessar a API local:

```env
VITE_API_BASE_URL=/api
VITE_PUBLIC_APP_URL=
VITE_API_PROXY_TARGET=http://localhost:8081
VITE_GOOGLE_MAPS_EMBED_API_KEY=
```

### 3. Iniciar o front-end

```bash
npm run dev
```

A aplicação ficará disponível em http://localhost:5173.

## Alternativa: subir o back-end sem Docker

Com Docker disponível apenas para o MariaDB e JDK 17 instalado:

```bash
cd ../chezTicket
docker compose up -d mariadb
cd backend
./mvnw spring-boot:run
```

No Windows, use `mvnw.cmd spring-boot:run`.

A API continuará disponível em http://localhost:8081 e o banco em `localhost:8080`.

## Scripts disponíveis

```bash
npm run dev      # servidor de desenvolvimento do Vite
npm run build    # verifica TypeScript e gera dist/
npm run lint     # executa o ESLint
npm run preview  # serve localmente a versão de produção gerada
```

## Variáveis de ambiente

| Variável | Desenvolvimento | Descrição |
|---|---|---|
| `VITE_API_BASE_URL` | `/api` | Base usada pelo front para chamadas HTTP |
| `VITE_API_PROXY_TARGET` | `http://localhost:8081` | Destino das chamadas `/api` no proxy do Vite |
| `VITE_PUBLIC_APP_URL` | vazio | Origem pública do front para links compartilháveis |
| `VITE_GOOGLE_MAPS_EMBED_API_KEY` | vazio | Chave da Google Maps Embed API |

O arquivo `.env` é local e não deve conter chaves reais em commits. Para alterar a porta do
proxy ou apontar para outra API, atualize `VITE_API_PROXY_TARGET`.

Para exibir o mapa na criação de eventos, configure `VITE_GOOGLE_MAPS_EMBED_API_KEY` com uma
chave da Google Maps Embed API. Restrinja a chave à API Maps Embed e às origens permitidas.
Sem a chave, a aplicação usa um link para abrir o endereço no Google Maps.

## Configuração de produção

Em produção:

- defina `VITE_API_BASE_URL` com a URL da API terminada em `/api`;
- defina `VITE_PUBLIC_APP_URL` com a origem pública do front;
- configure o CORS do back-end para aceitar essa origem;
- configure `CHEZTICKET_FRONTEND_URL` no back-end com a origem pública do front;
- configure `CHEZTICKET_PUBLIC_API_URL` com a origem pública da API, sem `/api`.

O proxy do Vite e o arquivo `.env` local são usados apenas no ambiente de desenvolvimento.

## Estrutura resumida

```text
src/
├── assets/      # imagens e recursos visuais
├── components/  # componentes reutilizáveis
├── context/     # estado global e contexto de autenticação
├── hooks/       # hooks compartilhados
├── pages/       # páginas da aplicação
├── services/    # integrações com a API
├── styles/      # estilos globais e módulos
└── types/       # tipos TypeScript
```
