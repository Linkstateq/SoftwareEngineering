import TaskCard from './TaskCard';
const statuses = ['Backlog', 'To Do', 'In Progress', 'Blocked', 'Completed'];
export default function KanbanBoard({ tasks, onStatus }) { return <div className="kanban">{statuses.map((status) => { const items = tasks.filter((t) => t.status === status); return <section className="kanban-column" key={status}><div className="kanban-heading"><h2>{status}</h2><span>{items.length}</span></div>{items.map((task) => <TaskCard key={task._id} task={task} onStatus={onStatus}/>)}{!items.length && <p className="column-empty">No tasks</p>}</section>; })}</div>; }
