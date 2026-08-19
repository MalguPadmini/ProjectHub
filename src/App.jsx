import { useEffect, useMemo, useState } from 'react'
import { NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Bell, ChevronDown, Command, LayoutDashboard, FolderKanban, ListChecks, Users, BarChart3, Settings, Search, Plus, Moon, Sun, LogOut, UserRound, Menu, X } from 'lucide-react'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import Tasks from './pages/Tasks'
import Team from './pages/Team'
import Analytics from './pages/Analytics'
import SettingsPage from './pages/Settings'
import NotFound from './pages/NotFound'
import Login from './pages/Login'
import { loadState, saveState, clearState } from './services/storage'
import { seedState } from './data/mockData'
import { api } from './services/api'

const nav = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/tasks', label: 'My Tasks', icon: ListChecks },
  { to: '/team', label: 'Team', icon: Users },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function App() {
  const [state, setState] = useState(loadState)
  const [online, setOnline] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [authenticated, setAuthenticated] = useState(() => sessionStorage.getItem('projectforge-auth') === '1')
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    saveState(state)
    document.documentElement.dataset.theme = state.settings.theme === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : state.settings.theme
    document.documentElement.dataset.accent = state.settings.accent
    document.documentElement.classList.toggle('compact', state.settings.compact)
  }, [state])

  useEffect(() => {
    api.health().then(() => setOnline(true)).catch(() => setOnline(false))
    api.bootstrap().then(remote => {
      if ((remote.projects?.length || remote.tasks?.length || remote.team?.length || remote.activity?.length)) {
        setState(prev => ({ ...prev, ...remote, settings: remote.settings || prev.settings }))
      }
    }).catch(() => {})
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault(); setSearchOpen(true)
      }
      if (event.key === 'Escape') { setSearchOpen(false); setProfileOpen(false); setNotificationsOpen(false) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const updateState = (patch) => setState(prev => ({ ...prev, ...patch }))
  const flash = (message, type = 'success') => { setToast({ message, type }); setTimeout(() => setToast(null), 2600) }
  const resetAll = () => { clearState(); setState(structuredClone(seedState)); flash('Workspace reset to demo data') }
  const login = (account) => { sessionStorage.setItem('projectforge-auth','1'); setState(prev => ({...prev, user:{...prev.user,name:account.name,email:account.email,initials:account.name.split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase()}})); setAuthenticated(true); flash('Welcome to ProjectForge') }

  const searchResults = useMemo(() => {
    const q = searchOpen?.trim?.().toLowerCase?.() || ''
    if (!q) return []
    return [
      ...state.projects.filter(p => !p.archived && `${p.name} ${p.description}`.toLowerCase().includes(q)).map(p => ({ type: 'Project', title: p.name, to: `/projects?project=${p.id}` })),
      ...state.tasks.filter(t => t.title.toLowerCase().includes(q)).map(t => ({ type: 'Task', title: t.title, to: '/tasks' })),
      ...state.team.filter(m => `${m.name} ${m.email}`.toLowerCase().includes(q)).map(m => ({ type: 'Member', title: m.name, to: '/team' })),
    ].slice(0, 10)
  }, [searchOpen, state])

  if (!authenticated) return <Login onLogin={login} />

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="brand"><div className="brand-mark">◆</div><span>ProjectForge</span></div>
        <div className="workspace-select"><div><span className="eyebrow">WORKSPACE</span><strong>Product Studio</strong></div><ChevronDown size={16}/></div>
        <nav className="side-nav">
          <span className="eyebrow nav-heading">WORKSPACE</span>
          {nav.map(({to,label,icon:Icon}) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setMobileOpen(false)} className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}><Icon size={20}/><span>{label}</span></NavLink>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="cloud-status"><span className={`status-dot ${online ? 'online' : ''}`}></span><div><strong>{online ? 'Cloudflare API' : 'Local workspace'}</strong><span>{online ? 'Connected' : 'Offline fallback'}</span></div></div>
          <div className="profile-mini"><div className="avatar">{state.user.initials}</div><div className="profile-text"><strong>{state.user.name}</strong><span>{state.user.role}</span></div><button className="icon-button" onClick={() => setProfileOpen(v=>!v)} aria-label="Open profile menu"><ChevronDown size={17}/></button></div>
        </div>
        <button className="mobile-close icon-button" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X/></button>
      </aside>

      {mobileOpen && <div className="backdrop" onClick={() => setMobileOpen(false)} />}

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu icon-button" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu/></button>
          <button className="search-trigger" onClick={() => setSearchOpen(true)}><Search size={19}/><span>Search anything...</span><kbd>Ctrl K</kbd></button>
          <div className="topbar-actions">
            <button className="icon-button" onClick={() => setNotificationsOpen(v=>!v)} aria-label="Notifications"><Bell size={20}/>{state.activity.length > 0 && <span className="notification-dot"/>}</button>
            <button className="top-profile" onClick={() => setProfileOpen(v=>!v)}><span className="avatar small">{state.user.initials}</span><span>{state.user.name.split(' ')[0]}</span><ChevronDown size={16}/></button>
          </div>
          {notificationsOpen && <div className="popover notifications"><div className="popover-header"><strong>Notifications</strong><span>{state.activity.length} updates</span></div>{state.activity.slice(0,4).map(a => <div className="notification" key={a.id}><span className="notification-icon">↗</span><div><strong>{a.text}</strong><span>{a.time}</span></div></div>)}</div>}
          {profileOpen && <div className="popover profile-popover"><div className="profile-popover-head"><span className="avatar">{state.user.initials}</span><div><strong>{state.user.name}</strong><span>{state.user.email}</span></div></div><button onClick={() => {navigate('/settings');setProfileOpen(false)}}><UserRound size={17}/> Profile & settings</button><button onClick={() => {sessionStorage.removeItem('projectforge-auth');setAuthenticated(false);setProfileOpen(false)}}><LogOut size={17}/> Sign out</button></div>}
        </header>

        <div className="page-wrap"><Routes>
          <Route path="/" element={<Dashboard state={state} onUpdate={updateState} flash={flash} />} />
          <Route path="/projects" element={<Projects state={state} onUpdate={updateState} flash={flash} />} />
          <Route path="/tasks" element={<Tasks state={state} onUpdate={updateState} flash={flash} />} />
          <Route path="/team" element={<Team state={state} onUpdate={updateState} flash={flash} />} />
          <Route path="/analytics" element={<Analytics state={state} />} />
          <Route path="/settings" element={<SettingsPage state={state} onUpdate={updateState} flash={flash} onReset={resetAll} />} />
          <Route path="*" element={<NotFound />} />
        </Routes></div>
      </main>

      <div className="mobile-nav">{nav.slice(0,5).map(({to,label,icon:Icon}) => <NavLink key={to} to={to} end={to==='/' } className={({isActive}) => isActive ? 'active' : ''}><Icon size={20}/><span>{label === 'My Tasks' ? 'Tasks' : label}</span></NavLink>)}</div>

      {searchOpen && <div className="modal-backdrop" onClick={() => setSearchOpen(false)}><div className="search-modal" onClick={e=>e.stopPropagation()}><div className="search-input"><Search size={20}/><input autoFocus value={searchOpen === true ? '' : searchOpen} onChange={e=>setSearchOpen(e.target.value)} placeholder="Search projects, tasks, members..."/><kbd>ESC</kbd></div>{typeof searchOpen === 'string' && searchOpen ? (searchResults.length ? <div className="search-results">{searchResults.map(r=><button key={`${r.type}-${r.title}`} onClick={()=>{navigate(r.to);setSearchOpen(false)}}><span>{r.type}</span><strong>{r.title}</strong></button>)}</div> : <div className="empty-search">No matching results.</div>) : <div className="search-hint"><Command size={16}/> Start typing to search your workspace</div>}</div></div>}
      {toast && <div className={`toast ${toast.type}`}>{toast.message}</div>}
    </div>
  )
}
