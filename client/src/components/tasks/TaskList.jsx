import EmptyState from '../common/EmptyState'; import TaskCard from './TaskCard';
export default function TaskList({ tasks, onStatus }) { return tasks.length ? <div className="task-list">{tasks.map((task) => <TaskCard key={task._id} task={task} onStatus={onStatus}/>)}</div> : <EmptyState title="No matching tasks" message="Adjust the filters or create a new task."/>; }
