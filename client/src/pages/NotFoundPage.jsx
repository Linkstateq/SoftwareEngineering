import { Link } from 'react-router-dom';
export default function NotFoundPage(){return <main className="not-found"><span>404</span><h1>This context is missing.</h1><p>The page may have moved or no longer exists.</p><Link className="btn btn-primary" to="/">Return home</Link></main>}
