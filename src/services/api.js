const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const api = {
  // User endpoints
  register: async (username, email, password) => {
    const response = await fetch(`${API_BASE_URL}/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, email, password }),
    });
    return response.json();
  },

  login: async (username, password) => {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });
    return response.json();
  },

  getUser: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`);
    return response.json();
  },

  // NotePage endpoints
  createNotePage: async (username, title, content, isPublic, token) => {
    const response = await fetch(`${API_BASE_URL}/notepages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ username, title, content, isPublic }),
    });
    return response.json();
  },

  getNotePage: async (notePageId, username, token) => {
    const response = await fetch(`${API_BASE_URL}/notepages/${notePageId}?username=${username}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.json();
  },

  getUserNotePages: async (username, token) => {
    const response = await fetch(`${API_BASE_URL}/notepages/user/${username}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.json();
  },

  getPublicNotePages: async (token) => {
    const response = await fetch(`${API_BASE_URL}/notepages/public`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.json();
  },

  searchNotePages: async (title, username = null, token = null) => {
    const url = username 
      ? `${API_BASE_URL}/notepages/search?title=${title}&username=${username}`
      : `${API_BASE_URL}/notepages/search?title=${title}`;
    const response = await fetch(url, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.json();
  },

  updateNotePage: async (notePageId, username, title, content, isPublic, token) => {
    const response = await fetch(`${API_BASE_URL}/notepages/${notePageId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ username, title, content, isPublic }),
    });
    return response.json();
  },

  deleteNotePage: async (notePageId, username, token) => {
    const response = await fetch(`${API_BASE_URL}/notepages/${notePageId}?username=${username}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    return response;
  },
};
