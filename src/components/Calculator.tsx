import { useCallback, useMemo, useState } from 'react';
import { formatNumber } from '../utils/calculatorUtils';
import styles from '../styles/Calculator.module.css';

type Operator = '+' | '−' | '×' | '÷';

type OperatorMemory = {
  value: number;
  operator: Operator;
};

type CalculatorProps = {
  onAddHistory: (input: string, result: string) => void;
  initialValue?: string;
};

function compute(a: number, b: number, op: Operator): number {
  switch (op) {
    case '+':
      return a + b;
    case '−':
      return a - b;
    case '×':
      return a * b;
    case '÷':
      return b === 0 ? NaN : a / b;
  }
}

function Calculator({ onAddHistory, initialValue }: CalculatorProps) {
  const [inputString, setInputString] = useState(initialValue ?? '0');
  const [operatorMemory, setOperatorMemory] = useState<OperatorMemory | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [result, setResult] = useState('');

  const currentValue = useMemo(() => parseFloat(inputString), [inputString]);
  const hasError = inputString === 'Error';

  const previewResult = useMemo(() => {
    if (operatorMemory === null || waitingForOperand || hasError) {
      return '';
    }

    return formatNumber(
      compute(operatorMemory.value, currentValue, operatorMemory.operator),
    );
  }, [operatorMemory, waitingForOperand, currentValue, hasError]);

  const handleNumber = useCallback(
    (digit: string) => {
      setResult('');

      setInputString((current) => {
        if (current === 'Error') {
          setWaitingForOperand(false);
          return digit;
        }

        if (waitingForOperand || current === '0' || current === '-0') {
          setWaitingForOperand(false);
          return current.startsWith('-') ? `-${digit}` : digit;
        }

        if (current.replace(/[-.]/g, '').length >= 12) {
          return current;
        }

        return current + digit;
      });
    },
    [waitingForOperand],
  );

  const handleDecimal = useCallback(() => {
    setResult('');

    setInputString((current) => {
      if (current === 'Error') {
        setWaitingForOperand(false);
        return '0.';
      }

      if (waitingForOperand) {
        setWaitingForOperand(false);
        return '0.';
      }

      if (current.includes('.')) {
        return current;
      }

      return `${current}.`;
    });
  }, [waitingForOperand]);

  const handleToggleSign = useCallback(() => {
    setResult('');

    setInputString((current) => {
      if (current === 'Error') {
        return current;
      }

      if (current === '0') {
        return '-0';
      }

      return current.startsWith('-') ? current.slice(1) : `-${current}`;
    });
  }, []);

  const handleDelete = useCallback(() => {
    setResult('');

    setInputString((current) => {
      if (waitingForOperand || current === 'Error') {
        return '0';
      }

      if (current.length <= 1 || (current.length === 2 && current.startsWith('-'))) {
        setWaitingForOperand(false);
        return '0';
      }

      return current.slice(0, -1);
    });
  }, [waitingForOperand]);

  const handleClear = useCallback(() => {
    setInputString('0');
    setOperatorMemory(null);
    setWaitingForOperand(false);
    setResult('');
  }, []);

  const handleOperator = useCallback(
    (nextOperator: Operator) => {
      if (hasError) {
        return;
      }

      if (operatorMemory !== null && !waitingForOperand) {
        const computed = compute(
          operatorMemory.value,
          currentValue,
          operatorMemory.operator,
        );
        const formatted = formatNumber(computed);

        if (formatted === 'Error') {
          setInputString('Error');
          setOperatorMemory(null);
          setWaitingForOperand(false);
          setResult('');
          return;
        }

        setInputString(formatted);
        setOperatorMemory({ value: parseFloat(formatted), operator: nextOperator });
        setWaitingForOperand(true);
        setResult('');
        return;
      }

      if (operatorMemory !== null && waitingForOperand) {
        setOperatorMemory({ ...operatorMemory, operator: nextOperator });
        setResult('');
        return;
      }

      setOperatorMemory({ value: currentValue, operator: nextOperator });
      setWaitingForOperand(true);
      setResult('');
    },
    [hasError, operatorMemory, waitingForOperand, currentValue],
  );

  const handleEquals = useCallback(() => {
    if (hasError || operatorMemory === null) {
      return;
    }

    const computed = compute(
      operatorMemory.value,
      currentValue,
      operatorMemory.operator,
    );
    const formatted = formatNumber(computed);
    const calculationInput = `${formatNumber(operatorMemory.value)} ${operatorMemory.operator} ${inputString}`;

    if (formatted !== 'Error') {
      onAddHistory(calculationInput, formatted);
    }

    setResult(formatted);
    setInputString(formatted);
    setOperatorMemory(null);
    setWaitingForOperand(true);
  }, [hasError, operatorMemory, currentValue, inputString, onAddHistory]);

  const expression = useMemo(() => {
    if (operatorMemory === null) {
      return '';
    }

    const left = formatNumber(operatorMemory.value);

    if (waitingForOperand) {
      return `${left} ${operatorMemory.operator}`;
    }

    return `${left} ${operatorMemory.operator} ${inputString}`;
  }, [operatorMemory, waitingForOperand, inputString]);

  const resultDisplay = result || previewResult;

  return (
    <section className={styles.calculator} aria-label="Standard calculator">
      <div className={styles.display} aria-live="polite">
        <output className={styles.expression}>{expression}</output>
        <output
          className={`${styles.input} ${hasError ? styles.inputError : ''}`}
          aria-label={hasError ? 'Error' : 'Current input'}
        >
          {inputString}
        </output>
        <output className={`${styles.result} ${hasError ? styles.resultError : ''}`}>
          {hasError ? 'Cannot divide by zero' : resultDisplay ? `= ${resultDisplay}` : '\u00A0'}
        </output>
      </div>

      <div className={styles.keypad}>
        <button type="button" className={styles.function} onClick={handleClear}>
          C
        </button>
        <button type="button" className={styles.function} onClick={handleDelete}>
          ⌫
        </button>
        <button type="button" className={styles.function} onClick={handleToggleSign}>
          ±
        </button>
        <button
          type="button"
          className={styles.operator}
          onClick={() => handleOperator('÷')}
        >
          ÷
        </button>

        {['7', '8', '9'].map((digit) => (
          <button
            key={digit}
            type="button"
            className={styles.digit}
            onClick={() => handleNumber(digit)}
          >
            {digit}
          </button>
        ))}
        <button
          type="button"
          className={styles.operator}
          onClick={() => handleOperator('×')}
        >
          ×
        </button>

        {['4', '5', '6'].map((digit) => (
          <button
            key={digit}
            type="button"
            className={styles.digit}
            onClick={() => handleNumber(digit)}
          >
            {digit}
          </button>
        ))}
        <button
          type="button"
          className={styles.operator}
          onClick={() => handleOperator('−')}
        >
          −
        </button>

        {['1', '2', '3'].map((digit) => (
          <button
            key={digit}
            type="button"
            className={styles.digit}
            onClick={() => handleNumber(digit)}
          >
            {digit}
          </button>
        ))}
        <button
          type="button"
          className={styles.operator}
          onClick={() => handleOperator('+')}
        >
          +
        </button>

        <button
          type="button"
          className={`${styles.digit} ${styles.zero}`}
          onClick={() => handleNumber('0')}
        >
          0
        </button>
        <button type="button" className={styles.digit} onClick={handleDecimal}>
          .
        </button>
        <button type="button" className={styles.equals} onClick={handleEquals}>
          =
        </button>
      </div>
    </section>
  );
}

export default Calculator;
