// hooks/useLearningPaths.js
// Hook to provide learning path data merged with persisted progress.

import { useEffect, useState, useCallback } from 'react';
import { learningPaths } from '../data/learningPaths';
import { loadProgress, computeProgress } from '../utils/learningProgress';

export const useLearningPaths = () => {
  const [paths, setPaths] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    const progressEntries = await loadProgress();
    const merged = learningPaths.map((lp) => {
      const entry = progressEntries.find((e) => e.id === lp.id);
      const progressPercent = entry
        ? computeProgress(entry, lp.modules, 5) // assume 5 lessons per module for now
        : 0;
      return {
        ...lp,
        progress: progressPercent,
        completed: entry?.completedAt ? true : false,
      };
    });
    setPaths(merged);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { paths, loading, refresh };
};
