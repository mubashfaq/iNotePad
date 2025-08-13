import React, { useEffect, useState, useCallback, useMemo } from 'react';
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

export async function updateNote(id, title, category, content) {
  const res = await fetch(`${API_URL}/notes/${id}`, {
    method: 'PUT', // or 'PATCH' if you only update some fields
    headers: getAuthHeaders(),
    body: JSON.stringify({ title, category, content })
  });
  return res.json();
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
  const [initialized, setInitialized] = useState(false);

  // LOGIN function
  const login = useCallback(async (email, password) => {
    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (data.success && data.data?.token) {
        setToken(data.data.token);
        setUser(data.data.user);

        // Fetch notes after login
        try {
          const notesRes = await getNote();
          setNotes(notesRes.success ? (Array.isArray(notesRes.data) ? notesRes.data : []) : []);
        } catch (error) {
          console.error('Error fetching notes after login:', error);
          setNotes([]);
        }
        setLoading(false);
      }

      return data;
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Login failed' };
    }
  }, []);

  // ADD NOTE function
  const addNote = useCallback(async (title, category, content) => {
    const res = await createNote(title, category, content);
    if (res.success) {
      setNotes(prevNotes => [res.note, ...prevNotes]);
    }
    return res;
  }, []);

  // LOGOUT function
  const logout = useCallback(async () => {
    try {
      await logoutApi();
    } catch (error) {
      console.error('Logout error:', error);
    }
    removeToken();
    setUser(null);
    setNotes([]);
    setLoading(false);
  }, []);

  // DELETE function
  const handleDeleteFromState = useCallback((id) => {
    setNotes((prevNotes) => prevNotes.filter((n) => n.id !== id));
  }, []);

  // FETCH NOTES function
  const fetchNotes = useCallback(async () => {
    if (!initialized) return; // Prevent calling before initialization

    setLoading(true);
    try {
      const res = await getNote();
      setNotes(res.success ? (Array.isArray(res.data) ? res.data : []) : []);
    } catch (error) {
      console.error('Error fetching notes:', error);
      setNotes([]);
    }
    setLoading(false);
  }, [initialized]);

  // Initialize app - ONLY RUNS ONCE
  useEffect(() => {
    const initializeApp = async () => {
      const token = getToken();

      if (token) {
        try {
          // Fetch user
          const userRes = await getUser();
          if (userRes.success) {
            setUser(userRes.user);

            // Fetch notes
            const notesRes = await getNote();
            setNotes(notesRes.success ? (Array.isArray(notesRes.data) ? notesRes.data : []) : []);
          } else {
            // Invalid token, remove it
            removeToken();
            setUser(null);
            setNotes([]);
          }
        } catch (error) {
          console.error('Initialization error:', error);
          removeToken();
          setUser(null);
          setNotes([]);
        }
      }

      setLoading(false);
      setInitialized(true);
    };

    initializeApp();
  }, []); // This will only run once when component mounts

  // Memoize context value to prevent unnecessary re-renders
  const contextValue = useMemo(() => ({
    user,
    notes,
    setNotes,
    loading,
    login,
    logout,
    addNote,
    fetchNotes,
    handleDeleteFromState
  }), [user, notes, setNotes, loading, login, logout, addNote, fetchNotes, handleDeleteFromState]);

  return (
    <NoteContext.Provider value={contextValue}>
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;