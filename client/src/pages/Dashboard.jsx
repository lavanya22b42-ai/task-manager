import { useEffect, useState } from 'react';
import { animate, motion } from 'framer-motion';
import { Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import useTasks from '../hooks/useTasks';
import TaskCard from '../components/TaskCard';

function CountUp({ to }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const c = animate(0, to, { duration: 1, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [to]);
  return <>{n}</>;
}

const same = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

export default function Dashboard() {
  const { user } = useAuth();
  const { tasks, update, remove } = useTasks();
  const today = new Date();
  const hour = today.getHours();
  const greet = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - today.getDay() + i);
    return d;
  });

  const completed = tasks.filter((t) => t.status === 'completed').length;
  const stats = [
    { label: 'Today', value: tasks.filter((t) => t.dueDate && same(t.dueDate, today)).length },
    { label: 'Assigned', value: tasks.length },
    { label: 'Completed', value: completed },
    { label: 'In Progress', value: tasks.filter((t) => t.status === 'in-progress').length },
  ];
  const pct = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const recent = tasks.slice(0, 3);

  const toggle = (t) => update(t._id, { ...t, status: t.status === 'completed' ? 'pending' : 'completed' });

  return (
    <div>
      <div className="top">
        <div>
          <div className="muted">Hey, {user.name} 👋</div>
          <div className="greet">{greet}</div>
        </div>
        <Bell size={22} />
      </div>
      <h1>Manage<br />Your Tasks</h1>

      <div className="week">
        {week.map((d, i) => (
          <motion.div key={i} className={'day' + (same(d, today) ? ' today' : '')} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}>
            <small>{d.toLocaleDateString('en', { weekday: 'short' }).slice(0, 1)}</small>
            <b>{d.getDate()}</b>
          </motion.div>
        ))}
      </div>

      <div className="stats">
        {stats.map((s, i) => (
          <motion.div key={s.label} className="stat" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.1 }} whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <small>{s.label}</small>
            <div className="num"><CountUp to={s.value} /> <span>Tasks</span></div>
          </motion.div>
        ))}
      </div>

      <div className="progress-card">
        <div className="between"><b>Overall Progress</b><span>{pct}%</span></div>
        <div className="bar"><motion.div className="fill" initial={{ width: 0 }} animate={{ width: pct + '%' }} transition={{ duration: 1, delay: 0.5 }} /></div>
      </div>

      <h3>Recent Tasks</h3>
      {recent.length === 0 && <p className="muted">No tasks yet. Go to Tasks tab and add one!</p>}
      {recent.map((t, i) => (
        <TaskCard key={t._id} task={t} index={i} onToggle={toggle} onEdit={() => {}} onDelete={remove} />
      ))}
    </div>
  );
}
