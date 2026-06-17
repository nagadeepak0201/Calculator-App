import { useCallback, useMemo, useState } from 'react';
import { formatNumber } from '../utils/calculatorUtils';
import { evaluateExpression } from '../utils/expressionEvaluator';
import styles from '../styles/Calculator.module.css';

type ScientificCalculatorProps = {
  onAddHistory: (input: string, result: string) => void;
  initialValue?: string;
};

type ScientificButton = {
  label: string;
  className?: string;
} & (
  | { type: 'append'; value: string }
  | { type: 'action'; action: 'clear' | 'delete' | 'equals' | 'toggleSign' }
);

const SCIENTIFIC_ROWS: ScientificButton[][] = [
  [
    { label: 'sin', type: 'append', value: 'sin(', className: styles.scientific },
    { label: 'cos', type: 'append', value: 'cos(', className: styles.scientific },
    { label: 'tan', type: 'append', value: 'tan(', className: styles.scientific },
    { label: 'log', type: 'append', value: 'log(', className: styles.scientific },
  ],
  [
    { label: 'ln', type: 'append', value: 'ln(', className: styles.scientific },
    { label: '√', type: 'append', value: 'sqrt(', className: styles.scientific },
    { label: 'x²', type: 'append', value: '^2', className: styles.scientific },
    { label: 'x^y', type: 'append', value: '^', className: styles.scientific },
  ],
  [
    { label: 'π', type: 'append', value: 'pi', className: styles.scientific },
    { label: 'e', type: 'append', value: 'e', className: styles.scientific },
    { label: '(', type: 'append', value: '(', className: styles.scientific },
    { label: ')', type: 'append', value: ')', className: styles.scientific },
  ],
  [
    { label: 'C', type: 'action', action: 'clear', className: styles.function },
    { label: '⌫', type: 'action', action: 'delete', className: styles.function },
    { label: '±', type: 'action', action: 'toggleSign', className: styles.function },
    { label: '÷', type: 'append', value: '/', className: styles.operator },
  ],
  [
    { label: '7', type: 'append', value: '7', className: styles.digit },
    { label: '8', type: 'append', value: '8', className: styles.digit },
    { label: '9', type: 'append', value: '9', className: styles.digit },
    { label: '×', type: 'append', value: '*', className: styles.operator },
  ],
  [
    { label: '4', type: 'append', value: '4', className: styles.digit },
    { label: '5', type: 'append', value: '5', className: styles.digit },
    { label: '6', type: 'append', value: '6', className: styles.digit },
    { label: '−', type: 'append', value: '-', className: styles.operator },
  ],
  [
    { label: '1', type: 'append', value: '1', className: styles.digit },
    { label: '2', type: 'append', value: '2', className: styles.digit },
    { label: '3', type: 'append', value: '3', className: styles.digit },
    { label: '+', type: 'append', value: '+', className: styles.operator },
  ],
  [
    { label: '0', type: 'append', value: '0', className: styles.digit },
    { label: '.', type: 'append', value: '.', className: styles.digit },
    {
      label: '=',
      type: 'action',
      action: 'equals',
      className: `${styles.equals} ${styles.scientificEquals}`,
    },
  ],
];

function ScientificCalculator({ onAddHistory, initialValue }: ScientificCalculatorProps) {
  const [expression, setExpression] = useState(initialValue ?? '0');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const hasError = Boolean(error);

  const preview = useMemo(() => {
    if (hasError || expression === '0' || expression.trim() === '') {
      return '';
    }

    try {
      return formatNumber(evaluateExpression(expression));
    } catch {
      return '';
    }
  }, [expression, hasError]);

  const append = useCallback((value: string) => {
    setError('');
    setResult('');

    setExpression((current) => {
      if (current === '0' && !'().'.includes(value) && !value.startsWith('sin')) {
        return value;
      }

      if (current.length >= 60) {
        return current;
      }

      return current + value;
    });
  }, []);

  const handleClear = useCallback(() => {
    setExpression('0');
    setResult('');
    setError('');
  }, []);

  const handleDelete = useCallback(() => {
    setError('');
    setResult('');

    setExpression((current) => {
      if (current === '0' || current.length <= 1) {
        return '0';
      }

      const trimmed = current.slice(0, -1);
      return trimmed === '' ? '0' : trimmed;
    });
  }, []);

  const handleToggleSign = useCallback(() => {
    setError('');
    setResult('');

    setExpression((current) => {
      if (current === '0' || hasError) {
        return current;
      }

      return current.startsWith('-') ? current.slice(1) : `-${current}`;
    });
  }, [hasError]);

  const handleEquals = useCallback(() => {
    try {
      const value = evaluateExpression(expression);
      const formatted = formatNumber(value);

      if (formatted === 'Error') {
        setError('Invalid calculation');
        return;
      }

      onAddHistory(expression, formatted);
      setResult(formatted);
      setExpression(formatted);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid expression');
      setResult('');
    }
  }, [expression, onAddHistory]);

  const handleButton = useCallback(
    (button: ScientificButton) => {
      if (button.type === 'append') {
        append(button.value);
        return;
      }

      switch (button.action) {
        case 'clear':
          handleClear();
          break;
        case 'delete':
          handleDelete();
          break;
        case 'toggleSign':
          handleToggleSign();
          break;
        case 'equals':
          handleEquals();
          break;
      }
    },
    [append, handleClear, handleDelete, handleEquals, handleToggleSign],
  );

  const resultDisplay = result || preview;

  return (
    <section
      className={`${styles.calculator} ${styles.scientificCalculator}`}
      aria-label="Scientific calculator"
    >
      <div className={styles.display} aria-live="polite">
        <output className={styles.expression} aria-label="Expression">
          {expression}
        </output>
        <output
          className={`${styles.result} ${hasError ? styles.resultError : ''}`}
          aria-label={hasError ? 'Error' : 'Result preview'}
        >
          {hasError ? error : resultDisplay ? `= ${resultDisplay}` : '\u00A0'}
        </output>
      </div>

      <div className={`${styles.keypad} ${styles.scientificKeypad}`}>
        {SCIENTIFIC_ROWS.map((row, rowIndex) =>
          row.map((button) => (
            <button
              key={`${rowIndex}-${button.label}`}
              type="button"
              className={button.className ?? styles.digit}
              onClick={() => handleButton(button)}
            >
              {button.label}
            </button>
          )),
        )}
      </div>
    </section>
  );
}

export default ScientificCalculator;
