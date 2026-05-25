import { useState } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import NotePageList from './components/NotePageList';
import NotePageForm from './components/NotePageForm';
import PublicNotesSearch from './components/PublicNotesSearch';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('register'); // register, login, search, dashboard
  const [editingNotePage, setEditingNotePage] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const handleRegisterSuccess = (user) => {
    setCurrentUser(user);
    setView('search');
  };

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setView('search');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setView('register');
  };

  const handleEdit = (notePage) => {
    setEditingNotePage(notePage);
    setShowForm(true);
  };

  const handleCreateNew = () => {
    setEditingNotePage(null);
    setShowForm(true);
  };

  const handleFormSave = () => {
    setShowForm(false);
    setEditingNotePage(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingNotePage(null);
  };

  const handleGoToDashboard = () => {
    setView('dashboard');
  };

  const handleGoToSearch = () => {
    setView('search');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>BrainCache</h1>
        {currentUser && (
          <div className="user-info">
            <span>Bienvenido, {currentUser.username}</span>
            <button onClick={handleLogout}>Cerrar Sesión</button>
          </div>
        )}
      </header>

      <main className="app-main">
        {!currentUser ? (
          <div className="auth-container">
            {view === 'register' ? (
              <>
                <Register onRegisterSuccess={handleRegisterSuccess} />
                <p>
                  ¿Ya tienes cuenta?{' '}
                  <button onClick={() => setView('login')}>Iniciar Sesión</button>
                </p>
              </>
            ) : (
              <>
                <Login onLoginSuccess={handleLoginSuccess} />
                <p>
                  ¿No tienes cuenta?{' '}
                  <button onClick={() => setView('register')}>Registrar</button>
                </p>
              </>
            )}
          </div>
        ) : (
          <>
            {view === 'search' ? (
              <PublicNotesSearch
                token={currentUser.token}
                onGoToDashboard={handleGoToDashboard}
              />
            ) : (
              <div className="dashboard">
                <div className="dashboard-header">
                  <h2>Mis Páginas de Notas</h2>
                  <div className="dashboard-actions">
                    <button onClick={handleGoToSearch}>🔍 Explorar Notas Públicas</button>
                    <button onClick={handleCreateNew}>Crear Nueva Página</button>
                  </div>
                </div>
                {showForm ? (
                  <NotePageForm
                    username={currentUser.username}
                    token={currentUser.token}
                    notePage={editingNotePage}
                    onSave={handleFormSave}
                    onCancel={handleFormCancel}
                  />
                ) : (
                  <NotePageList
                    username={currentUser.username}
                    token={currentUser.token}
                    onEdit={handleEdit}
                    onDelete={handleFormSave}
                  />
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
