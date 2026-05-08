import { useState } from 'react';
import RegistrationForm from './components/RegistrationForm';
import StudentTable from './components/StudentTable';
import './App.css';

export default function App() {
  const [view, setView] = useState('form');
  const [refresh, setRefresh] = useState(0);

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Student Registration — CSE 3839</h1>
        <nav>
          <button className={view === 'form' ? 'active' : ''} onClick={() => setView('form')}>
            Register
          </button>
          <button className={view === 'table' ? 'active' : ''} onClick={() => setView('table')}>
            View Students
          </button>
        </nav>
      </header>
      <main className="app-main">
        {view === 'form' && (
          <RegistrationForm onRegistered={() => { setRefresh((r) => r + 1); setView('table'); }} />
        )}
        {view === 'table' && <StudentTable key={refresh} />}
      </main>
    </div>
  );
}
