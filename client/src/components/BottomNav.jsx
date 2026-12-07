import { NavLink, useNavigate } from 'react-router-dom';
import { Home, ListChecks, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function BottomNav() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  return (
    <motion.nav className="bottom-nav" initial={{ y: 80 }} animate={{ y: 0 }} transition={{ delay: 0.3, type: 'spring' }}>
      <NavLink to="/home" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
        <Home size={20} /> <span>Home</span>
      </NavLink>
      <NavLink to="/tasks" className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}>
        <ListChecks size={20} /> <span>Tasks</span>
      </NavLink>
      <button
        className="nav-item"
        onClick={() => {
          logout();
          navigate('/');
        }}
      >
        <LogOut size={20} /> <span>Logout</span>
      </button>
    </motion.nav>
  );
}
