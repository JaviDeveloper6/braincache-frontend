import { useState, useEffect } from 'react';
import { api } from '../services/api';

function PublicNotesSearch({ token, onGoToDashboard }) {
  const [publicNotes, setPublicNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const loadPublicNotes = async (search = '') => {
    setLoading(true);
    setError('');
    
    try {
      let data;
      if (search) {
        data = await api.searchNotePages(search, null, token);
      } else {
        data = await api.getPublicNotePages(token);
      }
      
      setPublicNotes(data);
    } catch (err) {
      setError('Error al cargar las notas públicas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPublicNotes(searchTerm);
  }, [searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    loadPublicNotes(searchTerm);
  };

  return (
    <div className="public-notes-search">
      <div className="search-header">
        <h1>🔍 Explorar Notas Públicas</h1>
        <p>Descubre y busca notas compartidas por la comunidad</p>
        
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Buscar notas por título..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-button">
            Buscar
          </button>
        </form>

        <button onClick={onGoToDashboard} className="dashboard-button">
          📝 Mis Notas
        </button>
      </div>

      {loading && publicNotes.length === 0 ? (
        <div className="loading">Cargando notas públicas...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : publicNotes.length === 0 ? (
        <div className="empty-state">
          <p>No hay notas públicas disponibles</p>
        </div>
      ) : (
        <div className="notes-grid">
          {publicNotes.map((note) => (
            <div key={note.id} className="note-card">
              <h3>{note.title}</h3>
              <p className="note-content">{note.content}</p>
              <div className="note-meta">
                <span className="author">Por: {note.user?.username || 'Anónimo'}</span>
                <span className="date">
                  {new Date(note.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default PublicNotesSearch;
