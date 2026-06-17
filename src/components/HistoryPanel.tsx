import type { HistoryEntry } from '../utils/calculatorUtils';
import styles from '../styles/HistoryPanel.module.css';

type HistoryPanelProps = {
  history: HistoryEntry[];
  onClear: () => void;
  onSelect: (result: string) => void;
};

function HistoryPanel({ history, onClear, onSelect }: HistoryPanelProps) {
  return (
    <aside className={styles.panel} aria-label="Calculation history">
      <div className={styles.header}>
        <h2 className={styles.heading}>History</h2>
        {history.length > 0 && (
          <button type="button" className={styles.clearButton} onClick={onClear}>
            Clear
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className={styles.empty}>Completed calculations appear here.</p>
      ) : (
        <ul className={styles.list} role="log" aria-live="polite">
          {history.map((entry, index) => (
            <li key={`${entry.input}-${entry.result}-${index}`}>
              <button
                type="button"
                className={styles.item}
                onClick={() => onSelect(entry.result)}
                title="Use this result"
              >
                <span className={styles.mode}>
                  {entry.mode === 'scientific' ? 'Sci' : 'Std'}
                </span>
                <span className={styles.input}>{entry.input}</span>
                <span className={styles.result}>= {entry.result}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

export default HistoryPanel;
