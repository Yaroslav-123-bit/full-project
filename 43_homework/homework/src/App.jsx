
import { BrowserRouter, Routes, Route, NavLink } from 'react-router';

import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';

import './App.css';

const navigation = [
  { path: '/', label: 'Головна' },
  { path: '/about', label: 'Про нас' },
  { path: '/contact', label: 'Контакти' },
];

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <h1>React Router</h1>
          <p>Домашня робота №43.1</p>
        </header>

        <nav className="navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
              end
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route
              path="*"
              element={<h2>Сторінку не знайдено (404)</h2>}
            />
          </Routes>
        </main>

        <footer className="footer">
          <p>React • React Router • Vite</p>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
