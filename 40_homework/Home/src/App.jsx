import ControlledForm from './components/ControlledForm';
import UncontrolledForm from './components/UncontrolledForm';
import PostsList from './components/PostsList';
import './App.css';

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>React під контролем</h1>
        <p>Від стану до асинхронних запитів</p>
      </header>

      <div className="forms-grid">
        <ControlledForm />
        <UncontrolledForm />
      </div>

      <PostsList />
    </main>
  );
}

export default App;