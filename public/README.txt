# ProjectHub

ProjectHub is a full-stack project management and collaboration platform designed as a polished, portfolio-quality SaaS application for developers and teams.

The project combines a responsive React/Vite frontend with a Cloudflare Worker + Hono API and Cloudflare D1/R2 services. It is intended to demonstrate real application architecture rather than a basic CRUD dashboard.

## 1. Project Overview

ProjectHub brings project planning, task management, team collaboration, analytics, notifications, settings, and AI-assisted project planning into one workspace.

The original product concept was a lightweight combination of ideas commonly found in tools such as Linear, Trello, and GitHub Projects, while maintaining its own interface and architecture.

### Core goals

- Build a polished, responsive web application.
- Support project and task management.
- Support team/member management.
- Provide project and team analytics.
- Provide settings and personalization.
- Use Cloudflare for backend/API, database, and storage services.
- Provide an AI-assisted project planning capability.
- Demonstrate production-style frontend/backend separation.

---

## 2. Main Features

### Dashboard
- Active project overview
- Tasks due/overdue
- Progress indicators
- Recent activity
- Notifications

### Projects
- Create and manage projects
- Project description
- Status
- Deadline
- Progress
- Team members
- Search and filtering
- Archive/delete workflows

### Tasks
- Kanban workflow:
  - Backlog
  - Todo
  - In Progress
  - Review
  - Done
- Priority
- Labels
- Assignees
- Due dates
- Task completion and status changes
- Project association

### Team
- Team member list
- Roles such as Owner/Admin/Member
- Member details
- Workload/activity information
- Add/edit/remove member workflows

### Analytics
- Completion percentage
- Completed tasks
- Project progress
- Productivity/velocity-oriented metrics
- Team contribution
- Overdue work

### Settings
- Profile/workspace settings
- Appearance preferences
- Dark/light/system theme
- Accent preference
- Notification preferences
- Persistent settings

### Notifications and activity
- Notification interface
- Recent activity information
- User-facing feedback through toasts/status messages

### AI Project Planner
A user can describe a project in natural language, for example:

> I need to build a food delivery website in 3 weeks.

The planner can break the idea into project areas and actionable tasks, making the result easier to organize in the workspace.

---

## 3. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React + Vite |
| UI | HTML, CSS, responsive component architecture |
| Routing | React Router |
| Icons | Lucide React |
| Backend/API | Cloudflare Workers |
| API framework | Hono |
| Database | Cloudflare D1 |
| File storage | Cloudflare R2 |
| Validation | Zod |
| Frontend language | JavaScript / JSX |
| Worker language | TypeScript |
| Source control | Git / GitHub |
| Deployment | Cloudflare |

---

## 4. System Architecture

```text     
                        ProjectHub
                              |
              +---------------+---------------+
              |                               |
        React + Vite                    Cloudflare Worker
        Frontend                             |
              |                             Hono
              |                               |
              +------------ API --------------+
                              |
                  +-----------+-----------+
                  |           |           |
                  v           v           v
                 D1          R2         Auth
             Database      Files      Sessions
```

### Request flow

```text
User
  |
  v
React UI
  |
  v
Frontend service/API layer
  |
  v
Cloudflare Worker
  |
  +--> Hono routes
  |
  +--> D1 database
  |
  +--> R2 file storage
  |
  +--> Authentication/session handling
```

The architecture keeps presentation, API logic, persistence, and storage responsibilities separated.

---

## 5. Application Routes

| Route | Page |
|---|---|
| `/` | Dashboard |
| `/projects` | Projects |
| `/tasks` | My Tasks |
| `/team` | Team |
| `/analytics` | Analytics |
| `/settings` | Settings |

---

## 6. Suggested Project Structure

```text
ProjectHub/
|
├── src/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── dashboard/
│   │   ├── projects/
│   │   ├── tasks/
│   │   ├── team/
│   │   └── analytics/
│   │
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── Projects/
│   │   ├── Tasks/
│   │   ├── Team/
│   │   ├── Analytics/
│   │   └── Settings/
│   │
│   ├── hooks/
│   ├── services/
│   ├── lib/
│   ├── routes/
│   ├── context/
│   ├── types/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── worker/
│   ├── index.ts
│   ├── routes/
│   ├── middleware/
│   └── lib/
│
├── migrations/
├── public/
├── .env.example
├── .gitignore
├── package.json
├── vite.config.js
├── wrangler.jsonc
└── README.md
```

---

## 7. Database Design

The D1 database is intended to hold the application's persistent relational data.

### Main entities

```text
Users
  |
  +---- ProjectMembers ---- Projects
                              |
                              +---- Tasks
                              |
                              +---- Comments
                              |
                              +---- Labels
                              |
                              +---- Attachments

Users
  |
  +---- Notifications
  |
  +---- Activity
  |
  +---- Settings
```

### Representative entities

#### Users
Stores user identity and account information.

#### Projects
Stores project name, description, status, deadline and progress-related information.

#### ProjectMembers
Associates users with projects and their project-level roles.

#### Tasks
Stores task title, description, status, priority, assignee, due date and project relationship.

#### Comments
Stores discussion attached to tasks/projects.

#### Labels
Stores reusable task/project labels.

#### Attachments
Stores metadata for files stored through R2.

#### Notifications
Stores user-facing notification information.

#### Activity
Stores project/workspace activity for the activity feed and analytics.

#### Settings
Stores user/workspace preferences such as appearance and notification settings.

---

## 8. API Design

The frontend communicates with the Cloudflare Worker through HTTP API routes.

Representative API groups:

```text
GET     /api/projects
POST    /api/projects
GET     /api/projects/:id
PUT     /api/projects/:id
DELETE  /api/projects/:id

GET     /api/tasks
POST    /api/tasks
GET     /api/tasks/:id
PUT     /api/tasks/:id
DELETE  /api/tasks/:id

GET     /api/team
POST    /api/team
PUT     /api/team/:id
DELETE  /api/team/:id

GET     /api/analytics

GET     /api/settings
PUT     /api/settings

GET     /api/notifications
```

Actual route names should be treated as the source of truth in the Worker implementation when the API is changed.

---

## 9. Responsive Design

ProjectHub is designed for:

- Desktop
- Tablet
- Mobile

### Desktop
Uses a persistent sidebar and top application bar.

### Tablet
Uses a more compact navigation/layout.

### Mobile
Uses a mobile-friendly navigation pattern and responsive cards, tables, forms, boards and modals.

The UI uses readable typography, clear hierarchy, hover/focus states, empty states, loading states and error feedback.

---

## 10. Local Development

From the directory containing `package.json`:

```powershell
npm install
npm run dev
```

The local development server normally runs at:

```text
http://localhost:5173/
```

Do not run `npm install` from a parent wrapper folder that does not contain `package.json`.

---

## 11. Cloudflare Setup

The project uses Cloudflare Workers as the backend/API layer.

### Authenticate Wrangler

```powershell
npx wrangler login
```

### D1

Create/configure the D1 database and place the resulting database binding/configuration in `wrangler.jsonc`.

Apply migrations using the Wrangler commands appropriate to the configured database.

### R2

Create/configure the R2 bucket and connect it through the R2 binding in `wrangler.jsonc`.

### Secrets

Never commit production secrets to Git.

Use Wrangler secrets/environment configuration for sensitive values.

---

## 12. Deployment

After local testing:

```powershell
npm run build
npx wrangler deploy
```

Before deployment, verify:

- D1 binding is configured.
- R2 binding is configured.
- Required secrets are configured.
- Production environment variables are set.
- Database migrations are applied.
- Authentication/session configuration is valid.

---

## 13. Validation and Error Handling

The application should handle:

- Invalid form data
- Missing required fields
- Failed API requests
- Empty project/task/team states
- Loading states
- Database errors
- Authentication errors
- File upload failures
- Unauthorized operations

Zod is used for schema validation where request/response validation is required.

---

## 14. Testing Checklist

### Navigation
- [ ] Dashboard opens at `/`
- [ ] Projects opens at `/projects`
- [ ] Tasks opens at `/tasks`
- [ ] Team opens at `/team`
- [ ] Analytics opens at `/analytics`
- [ ] Settings opens at `/settings`
- [ ] Direct URLs load correctly

### Projects
- [ ] Create project
- [ ] Edit project
- [ ] Archive/delete project
- [ ] Search projects
- [ ] Filter projects
- [ ] Validate project form
- [ ] Handle empty/error states

### Tasks
- [ ] Create task
- [ ] Edit task
- [ ] Change task status
- [ ] Assign task
- [ ] Set priority
- [ ] Set due date
- [ ] Complete task

### Team
- [ ] Add member
- [ ] Edit member
- [ ] Remove member
- [ ] Display role
- [ ] Display workload/activity

### Settings
- [ ] Change theme
- [ ] Change accent
- [ ] Change notification settings
- [ ] Save settings
- [ ] Refresh and verify persistence

### Responsive UI
- [ ] Desktop
- [ ] Tablet
- [ ] Mobile
- [ ] Navigation
- [ ] Forms/modals
- [ ] Kanban layout
- [ ] Tables/cards

---

## 15. Security Considerations

- Validate API input.
- Protect authenticated endpoints.
- Enforce authorization for project/team operations.
- Keep secrets outside source control.
- Validate uploaded files.
- Avoid trusting client-provided ownership/role information.
- Use parameterized/database-safe queries.
- Configure production CORS and security policies appropriately.

---

## 16. Future Enhancements

Potential extensions include:

- Real-time collaboration
- More advanced AI planning
- Calendar integration
- GitHub integration
- Slack integration
- Advanced role-based permissions
- Time tracking
- More detailed reporting
- Automated project summaries
- Richer file/document collaboration

---

## 17. Conclusion

ProjectHub is designed to demonstrate more than a basic React interface. It combines responsive frontend engineering, routing, API development, relational database design, file storage, authentication architecture, project/task workflows, team collaboration, analytics, settings, and AI-assisted project planning.

The result is intended to be a strong portfolio project that can be discussed in terms of both user experience and full-stack engineering decisions.
