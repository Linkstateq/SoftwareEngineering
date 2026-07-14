import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { errorMessage } from '../api/axiosInstance';
import Button from '../components/common/Button';
import ErrorMessage from '../components/common/ErrorMessage';

const demoCredentials = { email: 'tahen@devcontext.local', password: 'Tahen123!' };

export default function LoginPage() {
  const { user, login } = useAuth();
  const [form, setForm] = useState(demoCredentials);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  if (user) return <Navigate to="/dashboard" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(form);
      toast.success('Welcome back');
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (requestError) {
      setError(errorMessage(requestError));
    } finally {
      setBusy(false);
    }
  };

  return <main className="auth-page">
    <Link className="brand" to="/"><span className="logo">D</span>DevContext</Link>
    <section className="auth-card">
      <span className="eyebrow">Welcome back</span>
      <h1>Continue your work</h1>
      <p>Log in to restore your tasks and saved context.</p>
      <div className="demo-credentials">
        <strong>Tahen Mun demo account</strong>
        <span>Credentials are prefilled. Run <code>npm run seed</code> once before logging in.</span>
      </div>
      <ErrorMessage message={error} />
      <form onSubmit={submit}>
        <label>Email<input type="email" required autoComplete="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
        <label>Password<input type="password" required autoComplete="current-password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /></label>
        <Button className="full" disabled={busy}>{busy ? 'Logging in…' : 'Log in'}</Button>
      </form>
      <p className="auth-switch">New to DevContext? <Link to="/register">Create an account</Link></p>
    </section>
  </main>;
}
