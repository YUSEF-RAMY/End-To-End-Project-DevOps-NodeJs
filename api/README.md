# API

Simple Express + MySQL REST API.

## Endpoints
- `GET /api/health` — health check
- `GET /api/items` — list items
- `POST /api/items` — create item `{ "name": "..." }`
- `PUT /api/items/:id` — update item `{ "name": "..." }`
- `DELETE /api/items/:id` — delete item

## Setup
```bash
cp .env.example .env   # fill in your DB credentials
npm install
npm start              # http://localhost:3001
```

## Environment variables
| Key | Description | Example |
|-----|-------------|---------|
| `PORT` | API port | `3001` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USER` | MySQL user | `yourusername` |
| `DB_PASSWORD` | MySQL password | `yourpassword` |
| `DB_NAME` | MySQL database | `yourdbname` |
