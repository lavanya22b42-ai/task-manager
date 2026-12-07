import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

export default function Auth() {
  const { login, signup } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (isLogin) await login(form.email, form.password);
      else await signup(form.name, form.email, form.password);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
    setBusy(false);
  };

  return (
    <div className="auth">
      <h1>{isLogin ? 'Welcome back' : 'Create account'}</h1>
      <p className="muted">{isLogin ? 'Login to manage your tasks' : 'Sign up to get started'}</p>
      <form onSubmit={submit}>
        <AnimatePresence>
          {!isLogin && (
            <motion.input key="n" placeholder="Name" value={form.name} onChange={set('name')} required
              initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 48 }} exit={{ opacity: 0, height: 0 }} />
          )}
        </AnimatePresence>
        <input type="email" placeholder="Email" value={form.email} onChange={set('email')} required />
        <input type="password" placeholder="Password" value={form.password} onChange={set('password')} required />
        {error && <motion.div className="error" initial={{ x: -10 }} animate={{ x: [0, -8, 8, 0] }}>{error}</motion.div>}
        <motion.button className="btn" disabled={busy} whileTap={{ scale: 0.96 }}>
          {busy ? 'Please wait...' : isLogin ? 'Login' : 'Sign Up'}
        </motion.button>
      </form>
      <p className="muted center">
        {isLogin ? "Don't have an account? " : 'Already have an account? '}
        <button className="link" onClick={() => { setIsLogin(!isLogin); setError(''); }}>
          {isLogin ? 'Sign Up' : 'Login'}
        </button>
      </p>
    </div>
  );
}
