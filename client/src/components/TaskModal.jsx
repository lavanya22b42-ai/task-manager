import { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function TaskModal({ task, onSave, onClose }) {
  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    priority: task?.priority || 'Medium',
    status: task?.status || 'pending',
    dueDate: task?.dueDate ? task.dueDate.slice(0, 10) : '',
  });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    await onSave(form);
    onClose();
  };

  return (
    <motion.div className="backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.form
        className="sheet"
        onClick={(e) => e.stopPropagation()}
        onSubmit={submit}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 28, stiffness: 260 }}
      >
        <div className="sheet-head">
          <h3>{task ? 'Edit Task' : 'New Task'}</h3>
          <button type="button" className="icon-btn" onClick={onClose}><X size={20} /></button>
        </div>
        <input placeholder="Task title" value={form.title} onChange={set('title')} autoFocus />
        <textarea placeholder="Description" rows={3} value={form.description} onChange={set('description')} />
        <div className="row">
          <select value={form.priority} onChange={set('priority')}>
            <option>High</option><option>Medium</option><option>Low</option>
          </select>
          <select value={form.status} onChange={set('status')}>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        <input type="date" value={form.dueDate} onChange={set('dueDate')} />
        <motion.button className="btn" whileTap={{ scale: 0.96 }}>
          {task ? 'Save Changes' : 'Add Task'}
        </motion.button>
      </motion.form>
    </motion.div>
  );
}
