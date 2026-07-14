import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { deleteTask, getTask, updateTask, updateTaskContext } from '../api/taskApi';
import { getProjects } from '../api/projectApi';
import { createFocusSession, getTaskFocusSessions } from '../api/focusSessionApi';
import { errorMessage } from '../api/axiosInstance';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import TaskForm from '../components/tasks/TaskForm';
import ContextSnapshotForm from '../components/tasks/ContextSnapshotForm';
import ResumeWorkPanel from '../components/tasks/ResumeWorkPanel';
import FocusTimer from '../components/tasks/FocusTimer';
import FocusSessionList from '../components/tasks/FocusSessionList';
import StatusBadge from '../components/common/StatusBadge';
import PriorityBadge from '../components/common/PriorityBadge';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';

export default function TaskDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [projects, setProjects] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [modal, setModal] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const loadTask = useCallback(async () => {
    try {
      const [taskData, projectData, sessionData] = await Promise.all([
        getTask(id),
        getProjects(),
        getTaskFocusSessions(id),
      ]);
      setTask(taskData);
      setProjects(projectData);
      setSessions(sessionData);
      setError('');
    } catch (requestError) {
      setError(errorMessage(requestError));
    }
  }, [id]);

  useEffect(() => {
    loadTask();
  }, [loadTask]);

  const saveTask = async (data) => {
    setBusy(true);
    try {
      await updateTask(id, data);
      toast.success('Task updated');
      setModal('');
      await loadTask();
    } catch (requestError) {
      toast.error(errorMessage(requestError));
    } finally {
      setBusy(false);
    }
  };

  const saveContext = async (data) => {
    setBusy(true);
    try {
      const updated = await updateTaskContext(id, data);
      setTask(updated);
      toast.success('Context snapshot saved');
      setModal('');
    } catch (requestError) {
      toast.error(errorMessage(requestError));
    } finally {
      setBusy(false);
    }
  };

  const saveFocus = async (data) => {
    setBusy(true);
    try {
      await createFocusSession({ ...data, task: id });
      toast.success('Focus session recorded');
      await loadTask();
    } catch (requestError) {
      toast.error(errorMessage(requestError));
      throw requestError;
    } finally {
      setBusy(false);
    }
  };

  const removeTask = async () => {
    try {
      await deleteTask(id);
      toast.success('Task deleted');
      navigate('/tasks');
    } catch (requestError) {
      toast.error(errorMessage(requestError));
    }
  };

  if (!task && !error) return <LoadingSpinner />;

  const overdue = task?.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Completed';

  return <>
    <Link className="back-link" to="/tasks">← Tasks</Link>
    <ErrorMessage message={error} />
    {task && <>
      <div className="page-heading task-detail-heading">
        <div>
          <div className="title-badges">
            <StatusBadge status={task.status} />
            <PriorityBadge priority={task.priority} />
            {overdue && <span className="overdue-label">Overdue</span>}
          </div>
          <h1>{task.title}</h1>
          <p>{task.description || 'No task description.'}</p>
        </div>
        <div className="heading-actions">
          <Button variant="secondary" onClick={() => setModal('task')}>Edit task</Button>
          <Button variant="danger" onClick={() => setConfirm(true)}>Delete</Button>
        </div>
      </div>
      <div className="task-facts">
        <span><small>Project</small>{task.project?.name || 'Unassigned'}</span>
        <span><small>Due date</small>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'Not set'}</span>
        <span><small>Estimate</small>{task.estimatedMinutes || 0} min</span>
        <span><small>Recorded</small>{task.actualMinutes || 0} min</span>
      </div>
      <div className="detail-grid">
        <div>
          <ResumeWorkPanel context={task.contextSnapshot} onEdit={() => setModal('context')} />
          <FocusSessionList sessions={sessions} />
        </div>
        <div>
          <FocusTimer onSave={saveFocus} busy={busy} />
          <section className="panel">
            <h2>Activity</h2>
            <ul className="activity-list">{[...(task.activityHistory || [])].reverse().map((item) => <li key={item._id}><span /><div><strong>{item.action}</strong><p>{item.details}</p><time>{new Date(item.createdAt).toLocaleString()}</time></div></li>)}</ul>
          </section>
        </div>
      </div>
      {modal === 'task' && <Modal title="Edit task" onClose={() => setModal('')}>
        <TaskForm initial={task} projects={projects} onSubmit={saveTask} onCancel={() => setModal('')} busy={busy} />
      </Modal>}
      {modal === 'context' && <Modal title="Edit development context" onClose={() => setModal('')}>
        <ContextSnapshotForm context={task.contextSnapshot} onSubmit={saveContext} onCancel={() => setModal('')} busy={busy} />
      </Modal>}
      <ConfirmDialog open={confirm} title="Delete task?" message="This also removes its recorded focus-session records. This action cannot be undone." onCancel={() => setConfirm(false)} onConfirm={removeTask} />
    </>}
  </>;
}
