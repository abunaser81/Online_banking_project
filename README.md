# Online Banking Project

Full-stack online banking app: polished frontend, Vercel serverless backend API, MongoDB Atlas database and admin panel.

## Features
- Polished home page with services and Developer Team section
- Customer registration with instant account number and 1000 welcome bonus
- Secure login (salted scrypt password hashing, signed session tokens)
- Dashboard: balance, deposit, withdraw, transfer, transaction history
- Admin panel: customer list, total balance, transactions, freeze/unfreeze accounts
- Backend health check at `/api?action=health`

## Routes
- `/` home, `/register`, `/login`, `/dashboard`, `/admin`
- API: `/api?action=health|register|login|me|deposit|withdraw|transfer|admin|admin-toggle`

## Environment variables (set in Vercel, never commit secrets)
- `MONGODB_URI`, `MONGODB_DB` (default `online_banking`)
- `JWT_SECRET`
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`

## Developer Team
- abubinnaser81 — original project creator
- abunaser81 — full-stack deployment, backend, database and admin

Original repository: https://github.com/abubinnaser81/Online_banking_project
