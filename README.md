# Forms Dashboard

Next.js 15 App Router · TypeScript · Tailwind CSS · shadcn/ui

## Setup

```bash
npm install
```

Create `.env.local`:
```env
AUTH_SECRET=           # openssl rand -hex 32
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

```bash
npm run dev
```

## Tests

```bash
npm run test
```

## Roles

| Role       | Access                        |
|------------|-------------------------------|
| Individual | View forms                    |
| Admin      | View · Create · Edit · Delete |

## Stack

- Next.js 15 (App Router, SSR/SSG, Route Handlers, Server Actions)
- NextAuth v5 (Credentials, JWT session)
- React Hook Form + Zod + shadcn Form (shared schema client/server, FormField/FormMessage for UX)
- Zustand (status filter UI state)
- Sonner (toasts)
- Vitest (unit tests for Zod schema)

## Note on Zustand

Zustand manages the status filter state in `FormsTable` (`lib/store.ts`). It's a valid use case, but a minor one — in a real app with no complex cross-component client state, it could easily be replaced with `useState`. Auth state is handled by NextAuth and there's no other global state, so Zustand's role here is intentionally minimal.
