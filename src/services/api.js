const API_BASE = import.meta.env.VITE_API_BASE || '/api'

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`)
  return data
}

export const api = {
  health: () => request('/health'),
  bootstrap: () => request('/bootstrap'),
  updateSettings: (settings) => request('/settings', { method: 'PUT', body: JSON.stringify(settings) }),
  projects: () => request('/projects'),
  createProject: (project) => request('/projects', { method: 'POST', body: JSON.stringify(project) }),
  updateProject: (id, project) => request(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(project) }),
  deleteProject: (id) => request(`/projects/${id}`, { method: 'DELETE' }),
  tasks: () => request('/tasks'),
  createTask: (task) => request('/tasks', { method: 'POST', body: JSON.stringify(task) }),
  updateTask: (id, task) => request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(task) }),
  team: () => request('/team'),
  createMember: (member) => request('/team', { method: 'POST', body: JSON.stringify(member) }),
  updateMember: (id, member) => request(`/team/${id}`, { method: 'PUT', body: JSON.stringify(member) }),
  deleteMember: (id) => request(`/team/${id}`, { method: 'DELETE' }),
  activity: () => request('/activity'),
  planProject: (description) => request('/ai/plan', { method: 'POST', body: JSON.stringify({ description }) }),
}
