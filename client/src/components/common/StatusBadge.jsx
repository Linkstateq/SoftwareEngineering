export default function StatusBadge({ status }) { return <span className={`badge status-${status?.toLowerCase().replaceAll(' ', '-')}`}>{status}</span>; }
