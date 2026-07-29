# AVIS Gym — Frontend

React + Vite website for AVIS Fitness Studio, Nagpur.

## Stack

- **Framework**: React 19 + Vite 7
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui (Radix primitives)
- **Animations**: Framer Motion
- **Routing**: Wouter
- **API calls**: TanStack Query + custom fetch client (inlined in `src/lib/api-client/`)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Run development server

```bash
npm run dev
```

Opens at **http://localhost:3000**

The frontend expects the backend API to be running and accessible at `/api`. When both are on the same domain/port this works automatically. If running them separately, configure a proxy or set up CORS on the backend.

### 3. Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy the `dist/` folder to any static host:

- **Netlify**: drag and drop `dist/`, or connect the repo with build command `npm run build` and publish dir `dist`
- **Vercel**: set build command `npm run build`, output dir `dist`
- **GitHub Pages / Cloudflare Pages**: same — publish `dist/`

## Environment variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Dev server port |
| `BASE_PATH` | `/` | URL base path (set to `/sub/` if hosting under a subpath) |

## Pages

| Route | Description |
|---|---|
| `/` | Landing page (hero, about, programs, facilities, trainers, pricing, contact) |
| `/admin` | Admin login |
| `/admin/dashboard` | Admin dashboard — view all leads (requires login) |
