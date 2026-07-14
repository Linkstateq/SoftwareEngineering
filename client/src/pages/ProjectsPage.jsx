import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { createProject, getProjects } from '../api/projectApi';
import { errorMessage } from '../api/axiosInstance';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import ProjectForm from '../components/projects/ProjectForm';
import ProjectCard from '../components/projects/ProjectCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import EmptyState from '../components/common/EmptyState';
import ErrorMessage from '../components/common/ErrorMessage';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const loadProjects = useCallback(async () => {
    try {
      setProjects(await getProjects());
      setError('');
    } catch (requestError) {
      setError(errorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const saveProject = async (data) => {
    setBusy(true);
    try {
      await createProject(data);
      toast.success('Project created');
      setOpen(false);
      await loadProjects();
    } catch (requestError) {
      toast.error(errorMessage(requestError));
    } finally {
      setBusy(false);
    }
  };

  return <>
    <div className="page-heading">
      <div>
        <span className="eyebrow">Organise related work</span>
        <h1>Projects</h1>
        <p>Group tasks into focused areas without losing individual context.</p>
      </div>
      <Button onClick={() => setOpen(true)}>+ New project</Button>
    </div>
    <ErrorMessage message={error} />
    {loading
      ? <LoadingSpinner />
      : projects.length
        ? <div className="project-grid">{projects.map((project) => <ProjectCard key={project._id} project={project} />)}</div>
        : <EmptyState title="Create your first project" message="Projects keep related developer tasks together." action={<Button onClick={() => setOpen(true)}>New project</Button>} />}
    {open && <Modal title="New project" onClose={() => setOpen(false)}>
      <ProjectForm onSubmit={saveProject} onCancel={() => setOpen(false)} busy={busy} />
    </Modal>}
  </>;
}
