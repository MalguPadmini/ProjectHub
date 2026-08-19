import { Activity, ArrowUpRight, CheckCircle2, Clock3, FolderKanban, Plus, Sparkles, Target, Users } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const progress = (project, tasks) => {
  const items = tasks.filter(t => t.projectId === project.id)
  return items.length ? Math.round(items.filter(t => t.status === 'Done').length / items.length * 100) : 0
}

export default function Dashboard({ state, onUpdate, flash }) {
  const navigate = useNavigate()
  const activeProjects = state.projects.filter(p => !p.archived)
  const openTasks = state.tasks.filter(t => t.status !== 'Done')
  const dueSoon = [...openTasks].sort((a,b)=>a.dueDate.localeCompare(b.dueDate)).slice(0,4)
  const overall = state.tasks.length ? Math.round(state.tasks.filter(t=>t.status==='Done').length/state.tasks.length*100) : 0

  const createQuickProject = () => {
    const project = { id: `p${Date.now()}`, name: 'New Project', description: 'A new workspace project.', status: 'Planning', deadline: '2026-09-30', color: 'violet', archived: false, createdAt: new Date().toISOString().slice(0,10) }
    onUpdate({ projects: [...state.projects, project] }); flash('Project created'); navigate('/projects')
  }

  return <div className="page">
    <div className="page-head"><div><span className="eyebrow">OVERVIEW</span><h1>Good evening, {state.user.name.split(' ')[0]} <span className="wave">👋</span></h1><p>Here’s what’s happening across your workspace.</p></div><button className="primary-button" onClick={createQuickProject}><Plus size={18}/> New project</button></div>
    <div className="stats-grid">
      <Stat icon={FolderKanban} label="Active projects" value={activeProjects.length} hint="Across your workspace" />
      <Stat icon={Clock3} label="Open tasks" value={openTasks.length} hint="Needs attention" />
      <Stat icon={Target} label="Completion" value={`${overall}%`} hint="All workspace tasks" />
      <Stat icon={Users} label="Team members" value={state.team.length} hint="Active collaborators" />
    </div>
    <div className="dashboard-grid">
      <section className="card projects-card"><div className="card-head"><div><span className="eyebrow">PROJECTS</span><h2>Your projects</h2></div><Link to="/projects">View all <ArrowUpRight size={16}/></Link></div><div className="project-list">{activeProjects.slice(0,4).map(p => <button className="project-row" key={p.id} onClick={()=>navigate(`/projects?project=${p.id}`)}><span className={`project-icon ${p.color}`}>{p.name.slice(0,1)}</span><span className="project-info"><strong>{p.name}</strong><small>{p.description}</small></span><span className="progress-wrap"><span className="progress-bar"><i style={{width:`${progress(p,state.tasks)}%`}}/></span><b>{progress(p,state.tasks)}%</b></span></button>)}</div></section>
      <section className="card"><div className="card-head"><div><span className="eyebrow">UP NEXT</span><h2>Tasks due soon</h2></div><Link to="/tasks">View tasks <ArrowUpRight size={16}/></Link></div><div className="task-list">{dueSoon.map(t => <button key={t.id} className="task-row" onClick={()=>navigate('/tasks')}><span className={`priority-dot ${t.priority.toLowerCase()}`}/><span><strong>{t.title}</strong><small>{t.dueDate} · {t.status}</small></span><span className="task-assignee">{state.team.find(m=>m.id===t.assigneeId)?.initials || '—'}</span></button>)}{!dueSoon.length && <div className="empty-state"><CheckCircle2/><strong>Everything is done.</strong><span>No open tasks need attention.</span></div>}</div></section>
    </div>
    <div className="dashboard-grid lower">
      <section className="card"><div className="card-head"><div><span className="eyebrow">ACTIVITY</span><h2>Recent activity</h2></div><Activity size={19}/></div><div className="activity-list">{state.activity.slice(0,5).map(a=><div className="activity-item" key={a.id}><span className="activity-avatar">↗</span><div><strong>{a.text}</strong><small>{a.time}</small></div></div>)}</div></section>
      <section className="card planner-card"><div className="planner-icon"><Sparkles/></div><div><span className="eyebrow">SMART PLANNER</span><h2>Turn an idea into a plan</h2><p>Describe a project and ProjectForge will generate a structured task plan for you.</p><button className="secondary-button" onClick={()=>navigate('/projects?planner=1')}>Open project planner <ArrowUpRight size={16}/></button></div></section>
    </div>
  </div>
}

function Stat({icon:Icon,label,value,hint}) { return <div className="stat-card"><div className="stat-icon"><Icon size={19}/></div><div><span>{label}</span><strong>{value}</strong><small>{hint}</small></div></div> }
