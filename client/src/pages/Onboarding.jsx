import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function Onboarding() {
  const navigate = useNavigate();
  return (
    <div className="onboard">
      <motion.div className="illustration" animate={{ y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}>
        <svg viewBox="0 0 240 200" width="260" fill="none" stroke="#9CC9B8" strokeWidth="2" strokeLinecap="round">
          <rect x="30" y="20" width="180" height="120" rx="14" fill="#0F4A35" />
          <path d="M55 55h20M55 80h20M55 105h20" stroke="#2ECC8F" strokeWidth="3" />
          <path d="M90 55h90M90 80h70M90 105h80" />
          <circle cx="190" cy="140" r="30" fill="#2ECC8F" stroke="none" />
          <path d="M177 140l9 9 17-18" stroke="#062A1F" strokeWidth="4" />
        </svg>
      </motion.div>
      <motion.div className="onboard-text" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h1>Stay Organized.<br />Stay Ahead.</h1>
        <p>Manage your tasks, set priorities, and track progress, all in one simple workspace designed to keep you focused.</p>
        <motion.button
          className="btn"
          onClick={() => navigate('/auth')}
          animate={{ boxShadow: ['0 0 0 0 rgba(46,204,143,.6)', '0 0 0 16px rgba(46,204,143,0)'] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          whileTap={{ scale: 0.96 }}
        >
          Begin Your Journey
        </motion.button>
      </motion.div>
    </div>
  );
}
