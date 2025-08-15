# Blog Platform (MERN)

A simple, production-grade blog platform with:
- Auth (JWT in httpOnly cookie)
- Markdown posts
- REST API with validation, pagination, and robust error handling
- React client with React Router + React Query

## Tech
- **Server:** Node.js, Express, MongoDB (Mongoose), Zod validation, Helmet, CORS, Rate limiter
- **Client:** React (Vite), React Router, React Query, Axios, react-markdown + remark-gfm
- **Tooling:** ESLint, Prettier, EditorConfig

## Quick start

1. **Start MongoDB**
   - Local MongoDB (default): `mongodb://localhost:27017/blog_platform`

2. **Server**
   ```bash
   cd server
   cp .env.example .env
   # edit FRONTEND_URL if needed (default http://localhost:5173)
   npm install
   npm run dev
   ```
   Server runs on `http://localhost:4000` by default.

3. **Client**
   ```bash
   cd ../client
   npm install
   npm run dev
   ```
   Open the printed local URL (usually `http://localhost:5173`).    

## Default environment

The server expects these env vars (see `.env.example`):
- `PORT=4000`
- `MONGODB_URI=mongodb://localhost:27017/blog_platform`
- `JWT_SECRET=supersecretchangeme`
- `JWT_EXPIRES_IN=7d`
- `FRONTEND_URL=http://localhost:5173`
- `COOKIE_SECURE=false` (set `true` in production with HTTPS)

## Scripts

- Server:
  - `npm run dev` (nodemon)
  - `npm start` (node)
  - `npm run lint`
- Client:
  - `npm run dev`
  - `npm run build`
  - `npm run preview`
  - `npm run lint`

## Notes

- Cookies are set as httpOnly and SameSite=Lax by default. Configure `COOKIE_SECURE=true` and serve over HTTPS in production.
