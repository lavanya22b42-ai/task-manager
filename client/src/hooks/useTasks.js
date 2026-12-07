import { useCallback, useEffect, useState } from 'react';
import api from '../api';

export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get('/tasks');
      setTasks(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const add = async (t) => {
    const { data } = await api.post('/tasks', t);
    setTasks((p) => [data, ...p]);
  };
  const update = async (id, t) => {
    const { data } = await api.put('/tasks/' + id, t);
    setTasks((p) => p.map((x) => (x._id === id ? data : x)));
  };
  const remove = async (id) => {
    await api.delete('/tasks/' + id);
    setTasks((p) => p.filter((x) => x._id !== id));
  };

  return { tasks, loading, add, update, remove };
}
