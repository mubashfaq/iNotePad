import React, { useEffect, useState } from 'react';
import NoteContext from './NoteContext';
const API_URL = "http://localhost:8000/api";

// Token management functions
const getToken = () => localStorage.getItem('auth_token');
const setToken = (token) => localStorage.setItem('auth_token', token);
const removeToken = () => localStorage.removeItem('auth_token');

const getAuthHeaders = () => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

// API functions
export async function createNote(title, category, content) {
  const res = await fetch(`${API_URL}/notes`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ title, category, content })
  });
  return res.json();
}

export async function getNote() {
  const res = await fetch(`${API_URL}/notes`, {
    method: 'GET',
    headers: getAuthHeaders()
  });
  return res.json();
}

export async function deleteNote(noteId) {
  const res = await fetch(`${API_URL}/notes/${noteId}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  return res.json();
}

export async function name(params) {
  
}

export async function signUp(name, email, password) {
  const res = await fetch(`${API_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  return res.json();
}

export async function getUser() {
  const res = await fetch(`${API_URL}/me`, {
    method: 'GET',
    headers: getAuthHeaders()
  });
  return res.json();
}

export async function logoutApi() {
  const res = await fetch(`${API_URL}/logout`, {
    method: 'POST',
    headers: getAuthHeaders()
  });
  return res.json();
}

const NoteState = (props) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const res = await getNote();
      if (res.success) {
        const notesArray = Array.isArray(res.data) ? res.data : [];
        setNotes(notesArray);
      } else {
        setNotes([]);
      }
    } catch (error) {
      console.error('Error fetching notes:', error);
      setNotes([]);
    }
    setLoading(false);
  };

  const fetchUser = async () => {
    try {
      const res = await getUser();
      if (res.success) {
        setUser(res.user);
      }
    } catch (error) {
      console.error('Error fetching user:', error);
      setUser(null);
    }
  };

  // NEW: Login function that automatically fetches data
  const login = async (email, password) => {
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (data.success && data.data?.token) {
        // Set token first
        setToken(data.data.token);

        // Set user in state
        setUser(data.data.user);

        // Automatically fetch notes after successful login
        await fetchNotes();
      }

      return data;
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Login failed' };
    }
  };

  const addNote = async (title, category, content) => {
    const res = await createNote(title, category, content);

    if (res.success) {
      setNotes(prevNotes => {
        const updatedNotes = [res.note, ...prevNotes];
        return updatedNotes;
      });
    }
    return res;
  };

  const logout = async () => {
    try {
      await logoutApi();
    } catch (error) {
      console.error('Logout error:', error);
    }
    removeToken();
    setUser(null);
    setNotes([]);
  };

  const handleDeleteFromState = (id) => {
    setNotes((prevNotes) => prevNotes.filter((n) => n.id !== id));
  };

  // Check for existing token on app load
  useEffect(() => {
    const initializeApp = async () => {
      const token = getToken();
      if (token) {
        await fetchUser();
        await fetchNotes();
      } else {
        setLoading(false);
      }
    };

    initializeApp();
  }, []);

  // Alternative: Watch for user changes and fetch notes
  useEffect(() => {
    if (user && getToken()) {
      fetchNotes();
    }
  }, [user]);

  return (
    <NoteContext.Provider value={{
      user,
      notes,
      loading,
      login,  // Expose login function
      logout,
      addNote,
      fetchNotes,
      handleDeleteFromState
    }}>
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;