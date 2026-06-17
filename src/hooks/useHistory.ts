import { useCallback, useEffect, useState } from 'react';
import {
  HistoryEntry,
  MAX_HISTORY_ITEMS,
  loadHistory,
  saveHistory,
} from '../utils/calculatorUtils';

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory);

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  const addEntry = useCallback(
    (input: string, result: string, mode: HistoryEntry['mode']) => {
      if (result === 'Error') {
        return;
      }

      setHistory((current) =>
        [{ input, result, mode }, ...current].slice(0, MAX_HISTORY_ITEMS),
      );
    },
    [],
  );

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return { history, addEntry, clearHistory };
}
