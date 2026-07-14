import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { deleteProject, getProject, updateProject } from '../api/projectApi';
import { getTasks } from '../api/taskApi';
import { errorMessage } from '../api/axiosInstance';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import ProjectForm from '../components/projects/ProjectForm';
import TaskList from '../components/tasks/TaskList';
import StatusBadge from '../components/common/StatusBadge';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorMessage from '../components/common/ErrorMessage';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState('');
  const [edit, setEdit] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);

  const loadProject = useCallback(async () => {
    try {
      const [projectData, taskData] = await Promise.all([getProject(id), getTasks({ project: id })]);
      setProject(projectData);
      setTasks(taskData);
      setError('');
    } catch (requestError) {
      setError(errorMessage(requestError));
    }
  }, [id]);

  useEffect(() => {
    loadProject();
  }, [loadProject]);

  const saveProject = async (data) => {
    setBusy(true);
    try {
      await updateProject(id, data);
      toast.success('Project updated');
      setEdit(false);
      await loadProject();
    } catch (requestError) {
      toast.error(errorMessage(requestError));
    } finally {
      setBusy(false);
    }
  };

  const removeProject = async () => {
    try {
      await deleteProject(id);
      toast.success('Project deleted; its tasks are now unassigned');
      navigate('/projects');
    } catch (requestError) {
      toast.error(errorMessage(requestError));
    }
  };

  if (!project && !error) return <LoadingSpinner />;

  return <>
    <Link className="back-link" to="/projects">← Projects</Link>
    <ErrorMessage message={error} />
    {project && <>
      <div className="page-heading">
        <div>
          <div className="title-badges"><StatusBadge status={project.status} /><span>{project.taskCount} tasks</span></div>
          <h1>{project.name}</h1>
          <p>{project.description || 'No project description.'}</p>
        </div>
        <div className="heading-actions">
          <Button variant="secondary" onClick={() => setEdit(true)}>Edit</Button>
          <Button variant="danger" onClick={() => setConfirm(true)}>Delete</Button>
        </div>
      </div>
      <section>
        <div className="section-heading"><h2>Project tasks</h2><Link to="/tasks">Manage tasks →</Link></div>
        <TaskList tasks={tasks} />
      </section>
      {edit && <Modal title="Edit project" onClose={() => setEdit(false)}>
        <ProjectForm initial={project} onSubmit={saveProject} onCancel={() => setEdit(false)} busy={busy} />
      </Modal>}
      <ConfirmDialog open={confirm} title="Delete project?" message="Tasks will remain in your workspace with no project assigned." onCancel={() => setConfirm(false)} onConfirm={removeProject} />
    </>}
  </>;
}
