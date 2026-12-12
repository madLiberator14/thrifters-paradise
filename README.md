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

Orders and contact messages use local JSON files during development unless `DATABASE_URL` is set. Production requires `DATABASE_URL` and stores records in Neon Postgres; the database table is created automatically. The admin dashboard displays both orders and contact messages, and the contact-message API requires an authenticated admin session for reads.

## Deploying to Vercel

1. Import this GitHub repository into a Vercel project and keep the default Next.js build and output settings.
2. Create a Neon Postgres database and add its connection string as the `DATABASE_URL` environment variable in Vercel.
3. Add `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` in Vercel. Use a unique, strong password and secret; never commit them or share them in chat.
4. Redeploy after setting the environment variables. The public contact form and checkout save records to Neon, and the admin dashboard is available at `/admin`.

The local JSON files are not copied to the hosted database. Keep `DATABASE_URL` and all admin values private.
