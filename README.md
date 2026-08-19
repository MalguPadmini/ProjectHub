# ProjectForge

ProjectForge is a polished full-stack project-management and collaboration workspace built as a real React SPA + Cloudflare Workers API. It is designed around the original ProjectForge requirements: projects, Kanban tasks, team management, analytics, settings, activity, a smart project planner, Cloudflare D1 persistence, and R2-ready file storage.

## Stack

- React + Vite
- React Router
- CSS (custom responsive design system)
- Lucide icons
- Hono on Cloudflare Workers
- Cloudflare D1 for relational persistence
- Cloudflare R2 for attachments
- Cloudflare Vite plugin for local Worker-runtime development
- Zod validation

Cloudflare's current React/Vite guidance uses the Cloudflare Vite plugin to run Worker code in the Workers runtime during local development and deploy the SPA assets and Worker together. The Hono + React template is also officially supported. See the official docs linked below.

## What is implemented

### Dashboard
- Active project, open task, completion and team metrics
- Project progress
- Upcoming tasks
- Activity feed
- Smart project planner entry point

### Projects
- Create / edit / archive / restore / delete
- Search and status filters
- Deadline and progress tracking
- AI-assisted starter plan generation

### Tasks
- Kanban: Backlog → Todo → In Progress → Review → Done
- Create / edit tasks
- Priority, labels, assignee and due date
- Complete tasks
- Project association

### Team
- Invite/add members
- Edit name, email, role, status and workload
- Remove members
- Member workload and status

### Analytics
- Completion metrics
- Delivery chart
- Project health
- Team contribution and workload

### Settings
- Dark / light / system appearance
- Accent color
- Compact density
- Notification preferences
- Reset demo workspace
- Settings are applied immediately and persisted locally; the Worker API persists them to D1 when D1 is configured.

### Workspace UX
- Responsive desktop/tablet/mobile layouts
- Mobile bottom navigation
- Global search (`Ctrl+K`)
- Notifications popover
- Profile menu
- Toast feedback
- Empty states and validation
- Normal readable typography (16px base; larger page headings)

## Local development

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm run dev
```

The Cloudflare Vite plugin runs the Worker alongside Vite. The frontend calls `/api/*`, so the same code path is used locally and in production.

If you have not configured a D1 database yet, the UI still has a local browser-storage fallback so you can use the application without a Cloudflare account. Once D1 is configured, the Worker API persists server-side data.

## Cloudflare setup

### 1. Authenticate Wrangler

```bash
npx wrangler login
```

### 2. Create D1

```bash
npx wrangler d1 create projectforge-db
```

Copy the returned database ID into `wrangler.jsonc` in the `database_id` field. The ZIP uses a zero UUID placeholder so local development can start; replace it before deploying.

### 3. Create R2

```bash
npx wrangler r2 bucket create projectforge-files
```

The bucket name must match `projectforge-files` in `wrangler.jsonc`.

### 4. Apply the schema and seed data

```bash
npx wrangler d1 execute projectforge-db --remote --file=./migrations.sql
```

### 5. Deploy

```bash
npm run cf:deploy
```

Cloudflare deploys the Worker and the built SPA assets as one Workers application. React routes use SPA fallback configuration.

## Optional AI provider

The smart planner works without an external AI key using a built-in deterministic planner. If you want a real AI provider, configure the Worker environment with:

```text
AI_API_URL=
AI_API_KEY=
AI_MODEL=
```

The Worker sends a JSON-only planning request and falls back safely if the provider is unavailable.

## R2 attachments

The Worker exposes:

- `POST /api/files` — multipart upload to R2
- `GET /api/files/:key` — read a stored object

The project is therefore ready for task/project attachments without introducing a separate storage server.

## Important Cloudflare note

The ZIP cannot contain your personal Cloudflare account's D1 database ID or R2 bucket credentials. `wrangler.jsonc` is therefore intentionally ready for your account, with the D1 ID left as a replacement value. Everything else is wired to the Cloudflare runtime and uses the same `/api` contract locally and after deployment.

## Useful commands

```bash
npm run dev
npm run build
npm run preview
npm run cf:dev
npm run cf:deploy
```

## Official Cloudflare documentation

- https://developers.cloudflare.com/workers/framework-guides/web-apps/react/
- https://developers.cloudflare.com/workers/framework-guides/web-apps/more-web-frameworks/hono/
- https://developers.cloudflare.com/workers/vite-plugin/
