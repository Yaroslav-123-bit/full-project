import StatefulComponent from "./components/StatefulComponent";
import "./App.css";

function App() {
  return (
    <main className="app">
      <h1>React: Stateful vs Stateless</h1>

      <p>Демонстрація компонентів зі станом та без власного стану.</p>

      <StatefulComponent />
    </main>
  );
}

export default App;
