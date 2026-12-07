# HelpDesk

Internal support-ticket demo with **two workspaces**:

- **Requester portal** (`/portal`): employees file and track only their own tickets.
- **Agent console** (`/admin`): support staff see the full queue, filter, and update status.

The home page (`/`) is a demo role picker. There is **no real login**. Ticket data lives in memory on the Next.js server and **resets when the server restarts**.

## Setup

```bash
cd helpdesk
npm install
npx playwright install chromium
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Choose requester or agent.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the App Router dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | Next.js ESLint |
| `npm test` | Jest + React Testing Library |
| `npm run test:e2e` | Playwright workflow |

```bash
npm run build
npx playwright install chromium
npm run test:e2e
```

## Architecture

| Layer | Role |
| --- | --- |
| Next.js App Router | Routes, SSR for portal/admin/detail, Node.js Route Handlers |
| In-memory store | Tickets and notes. Not durable. |
| TanStack React Query | Server data and mutations |
| Redux Toolkit | Client UI only: search/filters, demo role, toasts |

**Server-rendered:** admin, portal, and ticket detail prefetch tickets on the server.

**Client interaction:** role picker, filters, clickable summary cards, quick status actions, create form, notes.

## Screens

| Path | Audience |
| --- | --- |
| `/` | Choose requester or agent (demo) |
| `/portal` | User side: my tickets, progress, new request |
| `/admin` | Agent side: full queue, filters, inline status |
| `/tickets/new` | Create a ticket |
| `/tickets/[id]` | Details; agents can change status/priority; both can add notes |

## API (BFF)

| Method | Route | Behaviour |
| --- | --- | --- |
| `GET` | `/api/tickets` | List tickets. Optional `search`, `status`, `priority` |
| `GET` | `/api/tickets/[id]` | Ticket plus notes, or `404` |
| `POST` | `/api/tickets` | Create ticket |
| `PATCH` | `/api/tickets/[id]` | Update status and/or priority |
| `POST` | `/api/tickets/[id]/notes` | Add a conversation note |

## Tests

| Test | What it verifies |
| --- | --- |
| `__tests__/filterTickets.test.ts` | Filtering and status counts |
| `__tests__/TicketTable.test.tsx` | Ticket titles render |
| `__tests__/CreateTicketForm.test.tsx` | Required-field messages |
| `e2e/create-ticket.spec.ts` | Home → requester portal → create ticket → detail |

## In-memory limitation

The server store is in memory and resets when that process restarts. On Vercel, create and the next page can hit different servers, so this browser also keeps tickets you create or update in a `helpdesk-demo` cookie. That cookie is not a database: another browser, or clearing site data, will not see those tickets.
