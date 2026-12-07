import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import useTasks from '../hooks/useTasks';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';

const filters = [
  ['all', 'All'],
  ['pending', 'Pending'],
  ['in-progress', 'In Progress'],
  ['completed', 'Completed'],
];

export default function Tasks() {
  const { tasks, loading, add, update, remove } = useTasks();
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState(null); // null | 'new' | task

  const shown = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);
  const toggle = (t) => update(t._id, { ...t, status: t.status === 'completed' ? 'pending' : 'completed' });
  const save = (data) => (modal === 'new' ? add(data) : update(modal._id, data));

  return (
    <div>
      <div className="between">
        <h1 style={{ margin: 0 }}>Task List</h1>
        <motion.button className="fab" whileTap={{ scale: 0.85, rotate: 90 }} whileHover={{ scale: 1.1 }} onClick={() => setModal('new')}>
          <Plus size={22} />
        </motion.button>
      </div>

      <div className="chips">
        {filters.map(([k, label]) => (
          <button key={k} className={'chip' + (filter === k ? ' active' : '')} onClick={() => setFilter(k)}>
            {label}
          </button>
        ))}
      </div>

      {loading && <p className="muted">Loading...</p>}
      {!loading && shown.length === 0 && <p className="muted">No tasks here. Tap + to add one.</p>}

      <AnimatePresence>
        {shown.map((t, i) => (
          <TaskCard key={t._id} task={t} index={i} onToggle={toggle} onEdit={setModal} onDelete={remove} />
        ))}
      </AnimatePresence>

      <AnimatePresence>
        {modal && <TaskModal task={modal === 'new' ? null : modal} onSave={save} onClose={() => setModal(null)} />}
      </AnimatePresence>
    </div>
  );
}
