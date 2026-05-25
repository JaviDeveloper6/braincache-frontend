import { useState, useEffect } from 'react';
import { api } from '../services/api';

function NotePageList({ username, token, onEdit, onDelete }) {
  const [notePages, setNotePages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all'); // all, public, private

  useEffect(() => {
    loadNotePages();
  }, [username, filter]);

  const loadNotePages = async () => {
    setLoading(true);
    setError('');
    try {
      let data;
      if (filter === 'public') {
        const allUserPages = await api.getUserNotePages(username, token);
        data = allUserPages.filter(page => page.public);
      } else if (filter === 'private') {
        const allUserPages = await api.getUserNotePages(username, token);
        data = allUserPages.filter(page => !page.public);
      } else {
        // Cargar todas las páginas del usuario
        data = await api.getUserNotePages(username, token);
      }
      setNotePages(data);
    } catch (err) {
      setError('Error al cargar las páginas');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (notePageId) => {
    if (!window.confirm('¿Estás seguro de eliminar esta página?')) return;
    
    try {
      await api.deleteNotePage(notePageId, username, token);
      loadNotePages();
      if (onDelete) onDelete();
    } catch (err) {
      setError('Error al eliminar la página');
    }
  };

  if (loading) return <p>Cargando páginas...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="notepage-list">
      <div className="filter-buttons">
        <button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>
          Todas
        </button>
        <button onClick={() => setFilter('public')} className={filter === 'public' ? 'active' : ''}>
          Públicas
        </button>
        <button onClick={() => setFilter('private')} className={filter === 'private' ? 'active' : ''}>
          Privadas
        </button>
      </div>

      {notePages.length === 0 ? (
        <p>No hay páginas para mostrar</p>
      ) : (
        <div className="notepage-grid">
          {notePages.map((page) => (
            <div key={page.id} className="notepage-card">
              <h3>{page.title}</h3>
              <p className="notepage-content">{page.content}</p>
              <div className="notepage-meta">
                <span className={`badge ${page.public ? 'public' : 'private'}`}>
                  {page.public ? 'Pública' : 'Privada'}
                </span>
                <small>{new Date(page.createdAt).toLocaleDateString()}</small>
              </div>
              <div className="notepage-actions">
                <button onClick={() => onEdit(page)}>Editar</button>
                <button onClick={() => handleDelete(page.id)} className="delete">
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NotePageList;
