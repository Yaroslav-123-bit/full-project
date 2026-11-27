import { Suspense } from 'react';

import MessageComponent from './components/MessageComponent';
import ErrorBoundary from './components/ErrorBoundary';

import { messagePromise } from './data/messagePromise';

import './App.css';

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>React use() Hook</h1>

        <p>
          Демонстрація отримання асинхронних даних за допомогою Promise
        </p>
      </header>

      <ErrorBoundary>
        <Suspense
          fallback={
            <div className="loading-card">
              <div className="loader"></div>

              <h2>Завантаження...</h2>

              <p>Очікуємо відповідь від сервера</p>
            </div>
          }
        >
          <MessageComponent messagePromise={messagePromise} />
        </Suspense>
      </ErrorBoundary>

      <footer className="app-footer">
        <p>Навчальна робота №41.1</p>
        <p>React 19 • use() • Promise • Suspense • Error Boundary</p>
      </footer>
    </main>
  );
}

export default App;