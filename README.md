# SupportIQ

AI-assisted e-commerce support with cookie authentication, per-user conversations and tickets, policy retrieval, and server-validated support tools.

## Deploy a demo on Render

The included `render.yaml` deploys the API and React app as one service, so cookie authentication and `/api` requests stay on one origin.

1. Push this repository to GitHub and connect the repo to Render.
2. In Render, create a **Blueprint** from `codewithsatyamsharma/supportIQ` on the `main` branch.
3. Enter the requested `MONGO_URI`, `GEMINI_API_KEY`, and `OPENROUTER_API_KEY` in Render's private setup prompt. This portfolio Blueprint explicitly enables `SUPPORTIQ_DEMO_MODE` and uses `openrouter/free`; free models can be rate-limited or unavailable. For a paid production model, set `SUPPORTIQ_DEMO_MODE=false` and choose your paid `OPENROUTER_MODEL`. Render generates `JWT_SECRET`.
4. In MongoDB Atlas, allow the outbound IP ranges shown in the Render service's **Connect → Outbound** panel, and use a dedicated database user. Avoid opening Atlas access to every IP.
5. Wait for `/api/health` to pass, then ingest the policy documents from your computer with the production MongoDB URI and Gemini key configured locally in `server/.env`:

   ```sh
   cd server
   npm ci
   NODE_ENV=development npm run ingest:knowledge
   ```

6. Open the Render service URL, register, and try policy and order questions. Order lookups return data only after order/customer records are synced into SupportIQ.

The Blueprint uses Render's free service plan for a portfolio demo. Free web services can sleep after 15 minutes idle and take about a minute to wake; choose a paid plan for an always-on production service. [Render's free-plan limitations](https://render.com/docs/free)

## Production deployment with Docker Compose

### Requirements

- Docker Engine and Docker Compose
- A managed MongoDB deployment (MongoDB Atlas recommended)
- An OpenRouter API key and a paid, stable chat model ID
- A Gemini API key for policy embeddings and retrieval
- A domain name and a hosting platform or reverse proxy that terminates HTTPS

### Configure secrets

Copy `server/.env.example` to `server/.env`. Set:

| Variable | Value |
| --- | --- |
| `MONGO_URI` | Production MongoDB URI. Restrict database network access to the deployed service and use a dedicated database user. |
| `JWT_SECRET` | At least 32 random characters. Generate with `openssl rand -hex 32`. |
| `OPENROUTER_API_KEY` | Server-side secret from OpenRouter. |
| `OPENROUTER_MODEL` | A specific paid model ID available to your OpenRouter account. Free router models are rejected in production. |
| `GEMINI_API_KEY` | Server-side key with embedding API access. |
| `CLIENT_URL` | Exact public origin for the app, including `https://` and no trailing slash. |
| `TRUST_PROXY_HOPS` | Number of trusted proxies in front of the API. Keep `1` only when one trusted proxy is configured; use `0` when none is. |

Never commit `.env` or expose provider keys through `VITE_*` frontend variables. Confirm your platform provides HTTPS; the authentication cookie is marked secure in production.

### Build and launch

```sh
cp server/.env.example server/.env
# Edit server/.env with production values before continuing.
docker compose up --build -d
docker compose ps
curl -fsS https://YOUR_DOMAIN/api/health
```

Point the public HTTPS reverse proxy to the Compose web service on port `8080` (or set `HTTP_PORT`). The included Nginx configuration serves the React app, sends `/api` to the API container, and supports client-side routes. Keep the API container private; publish only the web service behind TLS.

### Ingest the policy documents

After the API environment is configured, run this once for a fresh database and again after policy documents change:

```sh
docker compose exec api node dist/scripts/ingest-knowledge.js
```

Ingestion calls Gemini and writes the policy chunks and embeddings into MongoDB. Local MongoDB can use the cosine retrieval fallback. Atlas deployments can additionally configure the `knowledge_vector_index` index to enable native vector search.

### Connect real commerce data before launch

Order and customer tools read from SupportIQ's MongoDB `Customer` and `Order` collections. This repository does not include a connector to an external storefront or a production data import/sync job. Before enabling customer order lookups, implement and validate a least-privilege sync from your commerce system, including customer identity mapping, updates, and deletion/retention handling. The demo database is not a source of live orders.

### Updates and operations

```sh
docker compose up --build -d
docker compose logs -f api
```

Back up MongoDB, rotate provider keys and the JWT secret through your secret manager, monitor provider quota and API errors, and keep dependencies and base images patched. The built-in rate limits use in-process memory, so run a single API instance per deployment unless you replace them with a shared Redis-backed store. Configure the edge proxy with request limits and HTTPS; use a paid model with provider terms suitable for customer data.

## Local development

Create `server/.env` from `server/.env.example`, set a local MongoDB URI and development keys, then run:

```sh
cd server && npm ci && npm run dev
```

In another terminal:

```sh
cd client && npm ci && npm run dev
```

Vite proxies `/api` to `http://localhost:5001`. For a new local database, run `cd server && npm run ingest:knowledge` once.

## Build checks

```sh
cd server && npm ci && npm run build
cd client && npm ci && npm run lint && npm run build
```

The GitHub Actions workflow runs the server tests and build plus the client lint and build on pushes and pull requests.
