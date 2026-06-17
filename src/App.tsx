import Calculator from './components/Calculator';
import styles from './styles/App.module.css';

function App() {
  return (
    <main className={styles.app}>
      <h1 className={styles.title}>Calculator</h1>
      <Calculator />
    </main>
  );
}

export default App;
