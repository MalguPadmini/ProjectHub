export const seedState = {
  user: { id: 'u1', name: 'Malgu Padmini', email: 'padmini@example.com', role: 'Owner', initials: 'MP' },
  settings: { theme: 'dark', accent: 'violet', compact: false, taskReminders: true, projectUpdates: true, weeklyAnalytics: true },
  projects: [
    { id: 'p1', name: 'PulseTwin', description: 'AI-powered digital twin experience for product teams.', status: 'In Progress', deadline: '2026-09-12', color: 'violet', archived: false, createdAt: '2026-07-02' },
    { id: 'p2', name: 'Portfolio Platform', description: 'Personal portfolio and case-study system.', status: 'In Progress', deadline: '2026-08-30', color: 'blue', archived: false, createdAt: '2026-06-15' },
    { id: 'p3', name: 'Campus Connect', description: 'Student collaboration and event workspace.', status: 'Planning', deadline: '2026-10-04', color: 'emerald', archived: false, createdAt: '2026-07-20' },
    { id: 'p4', name: 'Legacy Landing', description: 'Archived marketing experiment.', status: 'Done', deadline: '2026-06-20', color: 'amber', archived: true, createdAt: '2026-05-03' },
  ],
  tasks: [
    { id: 't1', projectId: 'p1', title: 'Define product architecture', status: 'Done', priority: 'High', assigneeId: 'm1', dueDate: '2026-08-16', labels: ['Architecture'], comments: 3 },
    { id: 't2', projectId: 'p1', title: 'Build authentication flow', status: 'In Progress', priority: 'High', assigneeId: 'm2', dueDate: '2026-08-23', labels: ['Backend', 'Auth'], comments: 2 },
    { id: 't3', projectId: 'p1', title: 'Dashboard redesign', status: 'Review', priority: 'Medium', assigneeId: 'm3', dueDate: '2026-08-25', labels: ['UI'], comments: 4 },
    { id: 't4', projectId: 'p2', title: 'Write project case studies', status: 'Todo', priority: 'Medium', assigneeId: 'm1', dueDate: '2026-08-28', labels: ['Content'], comments: 1 },
    { id: 't5', projectId: 'p2', title: 'Mobile responsive pass', status: 'In Progress', priority: 'High', assigneeId: 'm4', dueDate: '2026-08-21', labels: ['Frontend'], comments: 0 },
    { id: 't6', projectId: 'p3', title: 'Create event model', status: 'Backlog', priority: 'Low', assigneeId: 'm2', dueDate: '2026-09-10', labels: ['Database'], comments: 0 },
    { id: 't7', projectId: 'p3', title: 'Design onboarding', status: 'Todo', priority: 'Medium', assigneeId: 'm3', dueDate: '2026-09-12', labels: ['UX'], comments: 2 },
  ],
  team: [
    { id: 'm1', name: 'Malgu Padmini', email: 'padmini@example.com', role: 'Owner', status: 'Active', workload: 72, initials: 'MP' },
    { id: 'm2', name: 'Alex Johnson', email: 'alex@example.com', role: 'Admin', status: 'Active', workload: 84, initials: 'AJ' },
    { id: 'm3', name: 'Priya Shah', email: 'priya@example.com', role: 'Member', status: 'Active', workload: 61, initials: 'PS' },
    { id: 'm4', name: 'Jordan Lee', email: 'jordan@example.com', role: 'Member', status: 'Away', workload: 48, initials: 'JL' },
  ],
  activity: [
    { id: 'a1', text: 'Alex Johnson moved “Authentication flow” to In Progress', time: 'Today, 10:42 AM' },
    { id: 'a2', text: 'Priya Shah updated the Dashboard redesign', time: 'Today, 9:18 AM' },
    { id: 'a3', text: 'You completed “Define product architecture”', time: 'Yesterday, 6:07 PM' },
    { id: 'a4', text: 'Jordan Lee joined the team', time: 'Yesterday, 2:31 PM' },
  ],
}
