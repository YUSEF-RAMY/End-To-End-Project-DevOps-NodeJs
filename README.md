# EndToEndProject

Simple 2-tier Node.js app for DevOps practice (API + Web + MySQL).

## Structure
- [`api/`](./api) — Express + MySQL REST API (port `3001`)
- [`web/`](./web) — static page served by Express that consumes the API (port `3000`)

## Quick start (local)
1. Make sure MySQL is running and you have a database/user.
2. Start the API:
   ```bash
   cd api
   cp .env.example .env   # set DB_* values
   npm install
   npm start              # http://localhost:3001
   ```
3. Start the web app:
   ```bash
   cd web
   npm install
   npm start              # http://localhost:3000
   ```

Open http://localhost:3000 to view/add/edit/delete items.

## Notes
- Each service has its own `.env.example` (`api/.env.example`, `web/.env.example`).
- Real `.env` files are git-ignored.
