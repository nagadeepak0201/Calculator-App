import { useCallback, useState } from 'react';
import Calculator from './components/Calculator';
import HistoryPanel from './components/HistoryPanel';
import ScientificCalculator from './components/ScientificCalculator';
import { useHistory } from './hooks/useHistory';
import styles from './styles/App.module.css';

type CalculatorMode = 'standard' | 'scientific';

function App() {
  const { history, addEntry, clearHistory } = useHistory();
  const [mode, setMode] = useState<CalculatorMode>('standard');
  const [reuseValue, setReuseValue] = useState<string | undefined>();

  const handleAddHistory = useCallback(
    (input: string, result: string) => {
      addEntry(input, result, mode);
    },
    [addEntry, mode],
  );

  const handleHistorySelect = useCallback((result: string) => {
    setReuseValue(result);
  }, []);

  const handleModeChange = useCallback((nextMode: CalculatorMode) => {
    setMode(nextMode);
    setReuseValue(undefined);
  }, []);

  return (
    <main className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>Calculator</h1>
        <div className={styles.modeToggle} role="tablist" aria-label="Calculator mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'standard'}
            className={`${styles.modeButton} ${mode === 'standard' ? styles.modeButtonActive : ''}`}
            onClick={() => handleModeChange('standard')}
          >
            Standard
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'scientific'}
            className={`${styles.modeButton} ${mode === 'scientific' ? styles.modeButtonActive : ''}`}
            onClick={() => handleModeChange('scientific')}
          >
            Scientific
          </button>
        </div>
      </header>

      <div className={styles.workspace}>
        {mode === 'standard' ? (
          <Calculator
            key={reuseValue ?? 'standard'}
            onAddHistory={handleAddHistory}
            initialValue={reuseValue}
          />
        ) : (
          <ScientificCalculator
            key={reuseValue ?? 'scientific'}
            onAddHistory={handleAddHistory}
            initialValue={reuseValue}
          />
        )}

        <HistoryPanel
          history={history}
          onClear={clearHistory}
          onSelect={handleHistorySelect}
        />
      </div>
    </main>
  );
}

export default App;
