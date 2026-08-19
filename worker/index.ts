import { Hono } from 'hono'
import { z } from 'zod'

interface Env {
  DB?: D1Database
  FILES?: R2Bucket
  ASSETS: Fetcher
  AI_API_URL?: string
  AI_API_KEY?: string
  AI_MODEL?: string
}

const app = new Hono<{ Bindings: Env }>()
const json = (c: any, data: unknown, status = 200) => c.json(data, status)

const demo = {
  user: { id: 'u1', name: 'Malgu Padmini', email: 'padmini@example.com', role: 'Owner', initials: 'MP' },
  settings: { theme: 'dark', accent: 'violet', compact: false, taskReminders: true, projectUpdates: true, weeklyAnalytics: true },
}

const projectSchema = z.object({ name: z.string().min(1).max(120), description: z.string().max(1000).default(''), status: z.enum(['Planning','In Progress','Review','Done']).default('Planning'), deadline: z.string().min(8), color: z.string().default('violet'), archived: z.boolean().optional() })
const memberSchema = z.object({ name: z.string().min(2).max(100), email: z.string().email(), role: z.enum(['Owner','Admin','Member']), status: z.enum(['Active','Away','Invited']), workload: z.number().min(0).max(100), initials: z.string().optional() })
const taskSchema = z.object({ projectId: z.string(), title: z.string().min(1).max(200), status: z.enum(['Backlog','Todo','In Progress','Review','Done']), priority: z.enum(['High','Medium','Low']), assigneeId: z.string(), dueDate: z.string(), labels: z.array(z.string()).default([]), comments: z.number().default(0) })

async function tableExists(db: D1Database | undefined, table: string) {
  if (!db) return false
  try { await db.prepare(`SELECT 1 FROM ${table} LIMIT 1`).first(); return true } catch { return false }
}

async function getRows(c: any, table: string, fallback: unknown[]) {
  const db = c.env.DB as D1Database | undefined
  if (!db || !(await tableExists(db, table))) return fallback
  const { results } = await db.prepare(`SELECT * FROM ${table}`).all()
  return results
}

app.get('/api/health', (c) => json(c, { ok: true, cloudflare: true, d1: Boolean(c.env.DB), r2: Boolean(c.env.FILES) }))

app.get('/api/bootstrap', async (c) => {
  const projectsRaw: any[] = await getRows(c, 'projects', [])
  const tasksRaw: any[] = await getRows(c, 'tasks', [])
  const team = await getRows(c, 'team_members', [])
  const activity = await getRows(c, 'activity', [])
  const projects = projectsRaw.map(p => ({...p, archived: Boolean(p.archived)}))
  const tasks = tasksRaw.map(t => ({...t, labels: typeof t.labels === 'string' ? JSON.parse(t.labels || '[]') : (t.labels || [])}))
  return json(c, { user: demo.user, settings: demo.settings, projects, tasks, team, activity })
})

app.put('/api/settings', async (c) => {
  const body = await c.req.json()
  const settings = { ...demo.settings, ...body }
  const db = c.env.DB
  if (db) {
    try {
      await db.prepare(`INSERT INTO settings (id, theme, accent, compact, task_reminders, project_updates, weekly_analytics) VALUES (1,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET theme=excluded.theme, accent=excluded.accent, compact=excluded.compact, task_reminders=excluded.task_reminders, project_updates=excluded.project_updates, weekly_analytics=excluded.weekly_analytics`).bind(settings.theme, settings.accent, settings.compact ? 1 : 0, settings.taskReminders ? 1 : 0, settings.projectUpdates ? 1 : 0, settings.weeklyAnalytics ? 1 : 0).run()
    } catch {}
  }
  return json(c, { settings })
})

app.get('/api/projects', async (c) => json(c, await getRows(c, 'projects', [])))
app.post('/api/projects', async (c) => { const parsed = projectSchema.safeParse(await c.req.json()); if (!parsed.success) return json(c,{error:'Invalid project data'},400); const p=parsed.data; const id=crypto.randomUUID(); const db=c.env.DB; if(db) await db.prepare(`INSERT INTO projects (id,name,description,status,deadline,color,archived,created_at) VALUES (?,?,?,?,?,?,?,?)`).bind(id,p.name,p.description,p.status,p.deadline,p.color,p.archived?1:0,new Date().toISOString()).run(); return json(c,{project:{id,...p,archived:Boolean(p.archived)}},201) })
app.put('/api/projects/:id', async (c) => { const parsed=projectSchema.safeParse(await c.req.json()); if(!parsed.success)return json(c,{error:'Invalid project data'},400); const p=parsed.data; const id=c.req.param('id'); const db=c.env.DB;if(db) await db.prepare(`UPDATE projects SET name=?,description=?,status=?,deadline=?,color=?,archived=? WHERE id=?`).bind(p.name,p.description,p.status,p.deadline,p.color,p.archived?1:0,id).run();return json(c,{project:{id,...p,archived:Boolean(p.archived)}}) })
app.delete('/api/projects/:id', async c=>{const id=c.req.param('id');if(c.env.DB) await c.env.DB.prepare(`DELETE FROM projects WHERE id=?`).bind(id).run();return json(c,{ok:true})})

app.get('/api/tasks', async c=>json(c,await getRows(c,'tasks',[])))
app.post('/api/tasks', async c=>{const parsed=taskSchema.safeParse(await c.req.json());if(!parsed.success)return json(c,{error:'Invalid task data'},400);const t=parsed.data,id=crypto.randomUUID();if(c.env.DB) await c.env.DB.prepare(`INSERT INTO tasks (id,project_id,title,status,priority,assignee_id,due_date,labels,comments) VALUES (?,?,?,?,?,?,?,?,?)`).bind(id,t.projectId,t.title,t.status,t.priority,t.assigneeId,t.dueDate,JSON.stringify(t.labels),t.comments).run();return json(c,{task:{id,...t}},201)})
app.put('/api/tasks/:id', async c=>{const parsed=taskSchema.safeParse(await c.req.json());if(!parsed.success)return json(c,{error:'Invalid task data'},400);const t=parsed.data,id=c.req.param('id');if(c.env.DB) await c.env.DB.prepare(`UPDATE tasks SET project_id=?,title=?,status=?,priority=?,assignee_id=?,due_date=?,labels=?,comments=? WHERE id=?`).bind(t.projectId,t.title,t.status,t.priority,t.assigneeId,t.dueDate,JSON.stringify(t.labels),t.comments,id).run();return json(c,{task:{id,...t}})})

app.get('/api/team', async c=>json(c,await getRows(c,'team_members',[])))
app.post('/api/team', async c=>{const parsed=memberSchema.safeParse(await c.req.json());if(!parsed.success)return json(c,{error:'Invalid member data'},400);const m=parsed.data,id=crypto.randomUUID();if(c.env.DB) await c.env.DB.prepare(`INSERT INTO team_members (id,name,email,role,status,workload,initials) VALUES (?,?,?,?,?,?,?)`).bind(id,m.name,m.email,m.role,m.status,m.workload,m.initials||m.name.split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase()).run();return json(c,{member:{id,...m,initials:m.initials||m.name.split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase()}},201)})
app.put('/api/team/:id', async c=>{const parsed=memberSchema.safeParse(await c.req.json());if(!parsed.success)return json(c,{error:'Invalid member data'},400);const m=parsed.data,id=c.req.param('id'),initials=m.initials||m.name.split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase();if(c.env.DB) await c.env.DB.prepare(`UPDATE team_members SET name=?,email=?,role=?,status=?,workload=?,initials=? WHERE id=?`).bind(m.name,m.email,m.role,m.status,m.workload,initials,id).run();return json(c,{member:{id,...m,initials}})})
app.delete('/api/team/:id',async c=>{const id=c.req.param('id');if(c.env.DB) await c.env.DB.prepare(`DELETE FROM team_members WHERE id=?`).bind(id).run();return json(c,{ok:true})})
app.get('/api/activity',async c=>json(c,await getRows(c,'activity',[])))

app.post('/api/ai/plan', async c => {
  const { description } = await c.req.json<{description:string}>()
  if (!description?.trim()) return json(c,{error:'Description is required'},400)
  if (c.env.AI_API_URL && c.env.AI_API_KEY) {
    try {
      const response = await fetch(c.env.AI_API_URL, { method:'POST', headers:{'Content-Type':'application/json','Authorization':`Bearer ${c.env.AI_API_KEY}`}, body:JSON.stringify({model:c.env.AI_MODEL||'default',messages:[{role:'system',content:'Return JSON only with projectName, description, and tasks array. Each task has title and priority (High, Medium, Low).'}, {role:'user',content:description}]}) })
      if (response.ok) { const data:any=await response.json(); const content=data?.choices?.[0]?.message?.content; if(content) return json(c,JSON.parse(content)) }
    } catch {}
  }
  const projectName = description.split(/\s+/).slice(0,4).join(' ').replace(/[.!?]+$/,'') || 'New Project'
  return json(c,{projectName,description,tasks:[{title:'Define requirements',priority:'High'},{title:'Design the solution',priority:'High'},{title:'Build the first milestone',priority:'Medium'},{title:'Test and review',priority:'Medium'},{title:'Launch and document',priority:'Low'}]})
})

app.post('/api/files', async c => { if(!c.env.FILES) return json(c,{error:'R2 is not configured yet'},503); const form=await c.req.formData(); const file=form.get('file'); if(!(file instanceof File)) return json(c,{error:'File is required'},400); const key=`uploads/${crypto.randomUUID()}-${file.name}`; await c.env.FILES.put(key,file.stream(),{httpMetadata:{contentType:file.type}}); return json(c,{key,name:file.name,size:file.size,type:file.type},201) })
app.get('/api/files/:key{.+}', async c=>{if(!c.env.FILES)return c.json({error:'R2 is not configured yet'},503);const obj=await c.env.FILES.get(c.req.param('key'));if(!obj)return c.notFound();return new Response(obj.body,{headers:{'Content-Type':obj.httpMetadata?.contentType||'application/octet-stream'}})})

app.all('*', async c => c.env.ASSETS.fetch(c.req.raw))
export default app
