-- ProjectForge D1 initial schema. Run with: wrangler d1 execute projectforge-db --remote --file=./migrations.sql
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS settings (id INTEGER PRIMARY KEY, theme TEXT NOT NULL DEFAULT 'dark', accent TEXT NOT NULL DEFAULT 'violet', compact INTEGER NOT NULL DEFAULT 0, task_reminders INTEGER NOT NULL DEFAULT 1, project_updates INTEGER NOT NULL DEFAULT 1, weekly_analytics INTEGER NOT NULL DEFAULT 1);
CREATE TABLE IF NOT EXISTS projects (id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', status TEXT NOT NULL, deadline TEXT NOT NULL, color TEXT NOT NULL DEFAULT 'violet', archived INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS team_members (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE, role TEXT NOT NULL, status TEXT NOT NULL, workload INTEGER NOT NULL DEFAULT 0, initials TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS tasks (id TEXT PRIMARY KEY, project_id TEXT NOT NULL, title TEXT NOT NULL, status TEXT NOT NULL, priority TEXT NOT NULL, assignee_id TEXT NOT NULL, due_date TEXT NOT NULL, labels TEXT NOT NULL DEFAULT '[]', comments INTEGER NOT NULL DEFAULT 0, FOREIGN KEY(project_id) REFERENCES projects(id) ON DELETE CASCADE, FOREIGN KEY(assignee_id) REFERENCES team_members(id) ON DELETE RESTRICT);
CREATE TABLE IF NOT EXISTS activity (id TEXT PRIMARY KEY, text TEXT NOT NULL, time TEXT NOT NULL);
INSERT OR IGNORE INTO settings VALUES (1,'dark','violet',0,1,1,1);
INSERT OR IGNORE INTO projects (id,name,description,status,deadline,color,archived,created_at) VALUES
('p1','PulseTwin','AI-powered digital twin experience for product teams.','In Progress','2026-09-12','violet',0,'2026-07-02'),
('p2','Portfolio Platform','Personal portfolio and case-study system.','In Progress','2026-08-30','blue',0,'2026-06-15'),
('p3','Campus Connect','Student collaboration and event workspace.','Planning','2026-10-04','emerald',0,'2026-07-20');
INSERT OR IGNORE INTO team_members (id,name,email,role,status,workload,initials) VALUES
('m1','Malgu Padmini','padmini@example.com','Owner','Active',72,'MP'),
('m2','Alex Johnson','alex@example.com','Admin','Active',84,'AJ'),
('m3','Priya Shah','priya@example.com','Member','Active',61,'PS'),
('m4','Jordan Lee','jordan@example.com','Member','Away',48,'JL');
INSERT OR IGNORE INTO tasks (id,project_id,title,status,priority,assignee_id,due_date,labels,comments) VALUES
('t1','p1','Define product architecture','Done','High','m1','2026-08-16','["Architecture"]',3),
('t2','p1','Build authentication flow','In Progress','High','m2','2026-08-23','["Backend","Auth"]',2),
('t3','p1','Dashboard redesign','Review','Medium','m3','2026-08-25','["UI"]',4),
('t4','p2','Write project case studies','Todo','Medium','m1','2026-08-28','["Content"]',1),
('t5','p2','Mobile responsive pass','In Progress','High','m4','2026-08-21','["Frontend"]',0),
('t6','p3','Create event model','Backlog','Low','m2','2026-09-10','["Database"]',0),
('t7','p3','Design onboarding','Todo','Medium','m3','2026-09-12','["UX"]',2);
INSERT OR IGNORE INTO activity (id,text,time) VALUES
('a1','Alex Johnson moved “Authentication flow” to In Progress','Today, 10:42 AM'),
('a2','Priya Shah updated the Dashboard redesign','Today, 9:18 AM'),
('a3','You completed “Define product architecture”','Yesterday, 6:07 PM'),
('a4','Jordan Lee joined the team','Yesterday, 2:31 PM');
