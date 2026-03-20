import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchWorks, insertWork, updateWork as updateWorkDb, deleteWork as deleteWorkDb } from '../lib/supabase';

const WorksContext = createContext(null);

export function useWorks() {
  return useContext(WorksContext);
}

export function WorksProvider({ children, toast }) {
  const [works, setWorks] = useState([]);
  const [activeSeries, setActiveSeries] = useState('all');

  useEffect(() => {
    fetchWorks()
      .then(data => setWorks(data.map(w => ({ ...w, visible: true }))))
      .catch(err => console.error('Failed to load works:', err));
  }, []);

  const filteredWorks = works.filter(
    w => w.visible && (activeSeries === 'all' || w.series === activeSeries)
  );

  const addWork = useCallback(async (newWork) => {
    const saved = await insertWork(newWork);
    setWorks(prev => [...prev, { ...saved, visible: true }]);
    toast?.('Added');
  }, [toast]);

  const updateWork = useCallback(async (id, fields) => {
    await updateWorkDb(id, fields);
    setWorks(prev => prev.map(w => w.id === id ? { ...w, ...fields } : w));
    toast?.('Updated');
  }, [toast]);

  const deleteWork = useCallback(async (id) => {
    await deleteWorkDb(id);
    setWorks(prev => prev.filter(w => w.id !== id));
    toast?.('Deleted');
  }, [toast]);

  const toggleVisibility = useCallback((id) => {
    setWorks(prev => prev.map(w => {
      if (w.id === id) {
        const next = { ...w, visible: !w.visible };
        toast?.(next.visible ? 'Shown' : 'Hidden');
        return next;
      }
      return w;
    }));
  }, [toast]);

  return (
    <WorksContext.Provider value={{
      works,
      filteredWorks,
      activeSeries,
      setActiveSeries,
      addWork,
      updateWork,
      deleteWork,
      toggleVisibility,
    }}>
      {children}
    </WorksContext.Provider>
  );
}
