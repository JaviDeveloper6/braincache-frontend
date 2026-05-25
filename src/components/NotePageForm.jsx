import { useState, useEffect } from 'react';
import { api } from '../services/api';

function NotePageForm({ username, token, notePage, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    isPublic: false,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (notePage) {
      setFormData({
        title: notePage.title,
        content: notePage.content,
        isPublic: notePage.isPublic,
      });
    }
  }, [notePage]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (notePage) {
        // Actualizar página existente
        await api.updateNotePage(
          notePage.id,
          username,
          formData.title,
          formData.content,
          formData.isPublic,
          token
        );
      } else {
        // Crear nueva página
        await api.createNotePage(
          username,
          formData.title,
          formData.content,
          formData.isPublic,
          token
        );
      }
      onSave();
    } catch (err) {
      setError(err.message || 'Error al guardar la página');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="notepage-form">
      <h2>{notePage ? 'Editar Página' : 'Crear Nueva Página'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Título:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Contenido:</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            required
            rows="10"
          />
        </div>
        <div>
          <label>
            <input
              type="checkbox"
              name="isPublic"
              checked={formData.isPublic}
              onChange={handleChange}
            />
            Página pública
          </label>
        </div>
        {error && <p className="error">{error}</p>}
        <div className="form-actions">
          <button type="submit" disabled={loading}>
            {loading ? 'Guardando...' : notePage ? 'Actualizar' : 'Crear'}
          </button>
          <button type="button" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default NotePageForm;
