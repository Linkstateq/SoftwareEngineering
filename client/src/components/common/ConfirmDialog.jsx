import Button from './Button'; import Modal from './Modal';
export default function ConfirmDialog({ open, title, message, onConfirm, onCancel }) { if (!open) return null; return <Modal title={title} onClose={onCancel}><p>{message}</p><div className="form-actions"><Button variant="ghost" onClick={onCancel}>Cancel</Button><Button variant="danger" onClick={onConfirm}>Delete</Button></div></Modal>; }
