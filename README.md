# Mumbai Bookies

An illustrated website and reader-pass system for [Mumbai Bookies, the Sunday reading movement — add one line on what it is]. Readers sign up, get a library-card style "reader pass" with a unique accession ID, and the organisers can post notices and manage members from an admin portal.

**Live:** https://mumbai-bookies.vercel.app
[Unofficial / built with the organisers' permission — say which.]

![Screenshot of the home page](docs/home.png)

## Features
- Hand-illustrated street scene of CST with light and dark themes
- Sign-up and sign-in with Supabase Auth
- Reader passes with generated IDs like `MUM-SU-0A4F` (city, day, 4 hex digits)
- Digital passport drawer showing your pass
- Admin portal, limited to approved emails: edit the notice ticker, search members, reassign accession IDs

## Stack
| Part | Tech |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS 4, React Router |
| Backend | Node.js, Express 5, Mongoose |
| Data | MongoDB Atlas (passes, notices) |
| Auth | Supabase |
| Hosting | Vercel (client), Render (API) |

## How it fits together
The browser signs in with Supabase and receives a token. The Express API verifies that token before touching MongoDB, and checks admin routes against the `ADMIN_EMAILS` list.

## Run it locally
```bash
git clone https://github.com/beeth73/mumbai-bookies && cd mumbai-bookies
cd server && npm install && cp .env.example .env && npm run dev
cd ../client && npm install && cp .env.example .env && npm run dev
```

Environment variables (names only; never commit values):
- Server: `MONGODB_URI`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_EMAILS`, `PORT`
- Client: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_API_URL`

## What I learned
- [2 or 3 honest lines, e.g. designing the ID generator to avoid collisions, deploying across Vercel and Render, a security bug I found in my own code and how I fixed it]

## Known limitations
- [No automated tests yet, no rate limiting yet, etc. Delete each line as you fix it.]