import RegistrationForm from "./components/RegistrationForm";

import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Formik + Yup</h1>
        <p>Вебформа з валідацією даних</p>
      </header>

      <main className="app-content">
        <RegistrationForm />
      </main>

      <footer className="app-footer">
        <p>Домашня робота №47.1</p>
        <p>React • Formik • Yup</p>
      </footer>
    </div>
  );
}

export default App;
