
import React, { useState } from 'react';
import RegistrationForm from './components/RegistrationForm';
import DataTable from './components/DataTable';
import EmbedCode from './components/EmbedCode';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Registration } from './types';
import UserIcon from './components/icons/UserIcon';
import TableIcon from './components/icons/TableIcon';
import CodeIcon from './components/icons/CodeIcon';

type View = 'form' | 'data' | 'embed';

// FIX: Moved NavButton component outside of App component to avoid re-creation on every render and fix typing issues.
const NavButton = ({ activeView, targetView, setView, children }: { activeView: View; targetView: View; setView: React.Dispatch<React.SetStateAction<View>>; children: React.ReactNode }) => (
  <button
    onClick={() => setView(targetView)}
    className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 ${
      activeView === targetView
        ? 'bg-brand-primary text-white shadow-md'
        : 'bg-white text-brand-text hover:bg-gray-100'
    }`}
  >
    {children}
  </button>
);

const App: React.FC = () => {
  const [view, setView] = useState<View>('form');
  const [registrations, setRegistrations] = useLocalStorage<Registration[]>('registrations', []);

  const addRegistration = (registration: Registration) => {
    setRegistrations([...registrations, registration]);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-brand-text p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 text-center">
            <div className="bg-brand-primary inline-block p-4 rounded-full mb-4">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
            </div>
          <h1 className="text-4xl font-bold text-brand-primary">Sistema de Registro de Eventos</h1>
          <p className="text-brand-subtext mt-2 text-lg">Inscriba participantes, vea los datos y exporte la información fácilmente.</p>
        </header>

        <main className="bg-white rounded-xl shadow-lg overflow-hidden">
          <nav className="flex justify-center p-4 bg-gray-50 border-b border-gray-200 space-x-2">
            <NavButton activeView={view} targetView="form" setView={setView}>
              <UserIcon />
              Formulario
            </NavButton>
            <NavButton activeView={view} targetView="data" setView={setView}>
              <TableIcon />
              Registros ({registrations.length})
            </NavButton>
            <NavButton activeView={view} targetView="embed" setView={setView}>
              <CodeIcon />
              Insertar
            </NavButton>
          </nav>
          
          <div className="p-6 md:p-8">
            {view === 'form' && <RegistrationForm onAddRegistration={addRegistration} />}
            {view === 'data' && <DataTable registrations={registrations} />}
            {view === 'embed' && <EmbedCode />}
          </div>
        </main>

        <footer className="text-center mt-8 text-sm text-gray-500">
            <p>Creado con React, TypeScript y Tailwind CSS. Los datos se guardan localmente en su navegador.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
