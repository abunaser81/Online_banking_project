# Naser Bank Demo — Student Banking Project

> **Demo project — not a real bank.** This is a student educational project for learning full-stack web development. No real money is held or moved. Use fake/test details only; never enter real banking credentials.

Live demo: https://naser-bank-demo.vercel.app/

Full-stack demo: polished frontend, Vercel serverless backend API, MongoDB Atlas database and demo admin panel. All balances are pretend demo credits.

## Features
- Polished home page with project features, a clear demo disclaimer and developer footer
- Demo account creation with fake/test details and 1,000 sample demo credits
- Demo login (salted scrypt password hashing, signed session tokens)
- Demo dashboard: sample balance, pretend deposit/withdraw/transfer, transaction history
- Demo admin panel: demo account list, total demo balance, transactions, freeze/unfreeze test accounts
- Backend health check at `/api?action=health`

## Routes
- `/` home, `/register`, `/login`, `/dashboard`, `/admin`
- API: `/api?action=health|register|login|me|deposit|withdraw|transfer|admin|admin-toggle`

## Environment variables (set in Vercel, never commit secrets)
- `MONGODB_URI`, `MONGODB_DB`
- `JWT_SECRET`
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`

## Developer
This project was built by **Abu Bin Naser** alone.

- MERN Stack Developer
- Chattogram
- Email: abunaser50032@gmail.com
- WhatsApp: 01832617081
- Portfolio: https://ab-naser.vercel.app
- GitHub: https://github.com/abunaser81
