import DataFetcher from "./components/DataFetcher";
import "./App.css";

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>React useEffect + Axios</h1>
        <p>Демонстрація асинхронного отримання даних із сервера</p>
      </header>

      <DataFetcher />

      <footer className="app-footer">
        <p>Домашня робота №42.1</p>
        <p>React • useEffect • Axios • async/await</p>
      </footer>
    </main>
  );
}

export default App;
