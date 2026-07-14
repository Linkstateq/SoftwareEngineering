import 'dotenv/config';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import User from './models/User.js';
import Project from './models/Project.js';
import Task from './models/Task.js';
import FocusSession from './models/FocusSession.js';

const day = 86400000;
const now = Date.now();

try {
  await connectDatabase();
  const demoEmails = ['demo@devcontext.local', 'tahen@devcontext.local'];
  const existingUsers = await User.find({ email: { $in: demoEmails } });
  for (const existing of existingUsers) {
    await FocusSession.deleteMany({ owner: existing._id });
    await Task.deleteMany({ owner: existing._id });
    await Project.deleteMany({ owner: existing._id });
    await User.deleteOne({ _id: existing._id });
  }
  const user = await User.create({ name: 'Tahen Mun', email: 'tahen@devcontext.local', password: 'Tahen123!' });
  const [portal, toolkit] = await Project.create([
    { owner: user._id, name: 'Developer Portal', description: 'A self-service internal developer portal.', status: 'Active' },
    { owner: user._id, name: 'CLI Toolkit', description: 'Command-line productivity utilities.', status: 'Paused' },
  ]);
  const baseContext = { gitBranch: 'feature/auth-flow', currentFile: 'src/auth/session.js', currentModule: 'Authentication', lastCompletedAction: 'Added token validation', nextAction: 'Cover expired token flow with tests', blocker: '', referenceUrl: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Authorization', updatedAt: new Date() };
  const tasks = await Task.create([
    { owner: user._id, project: portal._id, title: 'Build authentication flow', description: 'Implement secure sign-in and session restoration.', status: 'In Progress', priority: 'Critical', dueDate: new Date(now + 2 * day), estimatedMinutes: 240, actualMinutes: 0, tags: ['auth', 'backend'], contextSnapshot: baseContext },
    { owner: user._id, project: portal._id, title: 'Fix dashboard empty state', description: 'Improve onboarding when no projects exist.', status: 'Blocked', priority: 'High', dueDate: new Date(now - 2 * day), tags: ['ui'], contextSnapshot: { gitBranch: 'fix/empty-state', currentFile: 'src/pages/Dashboard.jsx', blocker: 'Awaiting approved copy', nextAction: 'Apply final copy and add visual test', updatedAt: new Date() } },
    { owner: user._id, project: portal._id, title: 'Document API endpoints', status: 'To Do', priority: 'Medium', dueDate: new Date(now + 4 * day), tags: ['docs'] },
    { owner: user._id, project: portal._id, title: 'Create project model', status: 'Completed', priority: 'High', actualMinutes: 75, tags: ['database'] },
    { owner: user._id, project: toolkit._id, title: 'Design command parser', status: 'Backlog', priority: 'Medium', tags: ['cli'], contextSnapshot: { currentModule: 'Parser', nextAction: 'Compare subcommand parsing approaches', updatedAt: new Date() } },
    { owner: user._id, project: toolkit._id, title: 'Add configuration validation', status: 'To Do', priority: 'Critical', dueDate: new Date(now + 10 * day), tags: ['validation'] },
    { owner: user._id, project: toolkit._id, title: 'Write installation guide', status: 'Backlog', priority: 'Low', tags: ['docs'] },
    { owner: user._id, project: null, title: 'Review dependency updates', status: 'Completed', priority: 'Low', actualMinutes: 30, tags: ['maintenance'] },
  ]);
  await FocusSession.create([
    { owner: user._id, task: tasks[0]._id, startedAt: new Date(now - 3 * day), endedAt: new Date(now - 3 * day + 45 * 60000), durationMinutes: 45, note: 'Implemented login service' },
    { owner: user._id, task: tasks[0]._id, startedAt: new Date(now - 2 * day), endedAt: new Date(now - 2 * day + 30 * 60000), durationMinutes: 30, note: 'Added middleware' },
    { owner: user._id, task: tasks[3]._id, startedAt: new Date(now - 5 * day), endedAt: new Date(now - 5 * day + 75 * 60000), durationMinutes: 75, note: 'Schema and ownership indexes' },
  ]);
  tasks[0].actualMinutes = 75;
  await tasks[0].save();
  console.log('Tahen Mun demonstration data created. Email: tahen@devcontext.local Password: Tahen123!');
} catch (error) {
  console.error('Seed failed:', error.message);
  process.exitCode = 1;
} finally { await disconnectDatabase(); }
