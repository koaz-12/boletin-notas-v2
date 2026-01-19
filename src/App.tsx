/**
 * Main App Component - Boletín de Notas V2
 */
import { useEffect } from 'react';
import { useAppStore } from './stores/useAppStore';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import './index.css';

function App() {
  const { init, isLoading, sections, currentSectionId } = useAppStore();

  useEffect(() => {
    init();
  }, [init]);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Cargando...</p>
        </div>
      </div>
    );
  }

  // If no sections exist, show welcome screen
  if (sections.length === 0) {
    return <WelcomeScreen />;
  }

  return (
    <div className="h-screen flex bg-gray-100">
      {/* Sidebar - Section Navigator */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {currentSectionId ? (
          <Dashboard />
        ) : (
          <div className="h-full flex items-center justify-center">
            <p className="text-gray-500">Selecciona una sección para comenzar</p>
          </div>
        )}
      </main>
    </div>
  );
}

// Welcome screen for first-time users
function WelcomeScreen() {
  const { createSection } = useAppStore();

  const handleCreateFirst = async () => {
    await createSection('Sección A', '1', 'matutina', '');
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800">
      <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-md text-center">
        <div className="text-6xl mb-4">📚</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Boletín de Notas V2
        </h1>
        <p className="text-gray-600 mb-6">
          Sistema de gestión de calificaciones para nivel primario
        </p>
        <button
          onClick={handleCreateFirst}
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Crear Primera Sección
        </button>
        <p className="text-xs text-gray-400 mt-4">
          Podrás gestionar múltiples secciones y tandas
        </p>
      </div>
    </div>
  );
}

export default App;
