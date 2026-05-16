# Fusion Smart

Full-stack dashboard for energy-related data: costs, emissions, usage by department, appliances, meters (“compteurs”), and user management. The UI is a React (Create React App) client; the API is Express with MongoDB (Mongoose) and JWT authentication.

## Repository layout

| Directory | Role |
|-----------|------|
| `client/` | React SPA (`npm start` → dev server, typically port 3000) |
| `server/` | REST API (`npm start` → listens on port **5000**) |

Client requests target `http://localhost:5000` in development; keep the API running when using the app locally.

## Prerequisites

- Node.js (LTS recommended) and npm
- A MongoDB instance and connection string

## Environment (server)

Create `server/.env` (never commit real secrets):

```env
MONGO_URI=mongodb://localhost:27017/your-db-name
JWT_SECRET=your-long-random-secret
```

## Setup and run

**API**

```bash
cd server
npm install
npm run dev    # nodemon, or: npm start
```

**Client**

```bash
cd client
npm install
npm start
```

Open the URL printed by the React dev server (usually http://localhost:3000).

## Production build (client)

```bash
cd client
npm run build
```

Static output is written to `client/build/`.

## Further reading

- CRA-specific scripts and tooling: see `client/README.md`.
