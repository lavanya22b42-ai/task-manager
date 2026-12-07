import { motion } from 'framer-motion';
import { Pencil, Trash2, Calendar } from 'lucide-react';

export default function TaskCard({ task, onToggle, onEdit, onDelete, index = 0 }) {
  const done = task.status === 'completed';
  return (
    <motion.div
      layout
      className={'task-card' + (done ? ' done' : '')}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 120, scale: 0.9 }}
      transition={{ delay: index * 0.05 }}
      whileTap={{ scale: 0.98 }}
    >
      <motion.button className={'check' + (done ? ' on' : '')} onClick={() => onToggle(task)} whileTap={{ scale: 0.8 }}>
        <svg viewBox="0 0 24 24" width="18" height="18">
          <motion.path
            d="M5 13l4 4L19 7"
            fill="none"
            stroke="#062A1F"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ pathLength: done ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          />
        </svg>
      </motion.button>

      <div className="task-body">
        <div className="task-title">{task.title}</div>
        {task.description && <div className="task-desc">{task.description}</div>}
        <div className="task-meta">
          <span className={'tag ' + task.priority.toLowerCase()}>{task.priority}</span>
          <span className="tag status">{task.status}</span>
          {task.dueDate && (
            <span className="due">
              <Calendar size={12} /> {new Date(task.dueDate).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button onClick={() => onEdit(task)}><Pencil size={16} /></button>
        <button onClick={() => onDelete(task._id)}><Trash2 size={16} /></button>
      </div>
    </motion.div>
  );
}
