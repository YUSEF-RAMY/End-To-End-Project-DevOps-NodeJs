# Web

Simple static page (served by Express) that displays and manages items from the API.

## Setup
```bash
cp .env.example .env   # PORT=3000, API_URL=http://localhost:3001
npm install
npm start              # http://localhost:3000
```

`.env` is loaded automatically; `PORT` sets the web port (`3000`) and `API_URL` points to the API (`http://localhost:3001`).

## Environment variables
| Key | Description | Example |
|-----|-------------|---------|
| `PORT` | Web server port | `3000` |
| `API_URL` | Backend API base URL | `http://localhost:3001` |

Example:
```bash
API_URL=http://localhost:3001 PORT=3000 npm start
```
