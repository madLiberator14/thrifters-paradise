Thrifters Paradise is a Next.js storefront for curated pre-loved fashion.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Admin

Copy `.env.example` to `.env.local` and set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and a unique `ADMIN_SESSION_SECRET`. Generate a secret with:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Admin sign-in is disabled until all three values are configured. Never commit `.env.local` or share these credentials.

## Commands

- `npm run dev` - start the local development server
- `npm run lint` - run ESLint
- `npm run build` - create a production build

Orders and contact messages are stored as JSON under `data/`. This is suitable only for local development; use a persistent database and a managed authentication provider when deploying to serverless hosting.
