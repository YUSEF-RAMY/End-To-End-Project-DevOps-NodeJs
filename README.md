# EndToEndProject

Simple 2-tier Node.js app for DevOps practice (API + Web + MySQL).

## Structure & ports
| Service | Directory | Port | URL | Env file | Docker |
|---------|-----------|------|-----|----------|--------|
| API (Express + MySQL) | [`api/`](./api) | `3001` | http://localhost:3001 | `api/.env` (`PORT=3001`) | `api/Dockerfile` (`EXPOSE 3001`) |
| Web (Express static page) | [`web/`](./web) | `3000` | http://localhost:3000 | `web/.env` (`PORT=3000`, `API_URL=http://localhost:3001`) | `web/Dockerfile` (`EXPOSE 3000`) |

The web app loads `.env` and uses `API_URL` to talk to the API, so keep `API_URL=http://localhost:3001`.

## Quick start (local)
1. Make sure MySQL is running and you have a database/user.
2. Start the API:
   ```bash
   cd api
   cp .env.example .env   # set DB_* values; PORT=3001
   npm install
   npm start              # http://localhost:3001
   ```
3. Start the web app:
   ```bash
   cd web
   cp .env.example .env   # PORT=3000, API_URL=http://localhost:3001
   npm install
   npm start              # http://localhost:3000
   ```

Open http://localhost:3000 to view/add/edit/delete items.

## Notes
- Each service has its own `.env.example` (`api/.env.example`, `web/.env.example`).
- Real `.env` files are git-ignored; both services read their `PORT` from `.env` (defaults: `3000` for web, `3001` for API).
- If you change the API port, update `API_URL` in `web/.env` to match.
