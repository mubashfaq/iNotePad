// import React, { useContext } from 'react';
import NoteContext from './NoteContext';
const API_URL = "http://localhost:8000/api";
const BASE_URL = "http://localhost:8000"; // For sanctum CSRF cookie

async function getCsrfCookie() {
  await fetch(`${BASE_URL}/sanctum/csrf-cookie`, {
    method: 'GET',
    credentials: 'include'
  });
}


export async function createNote(title, category, content) {
  await getCsrfCookie(); // ✅ Get CSRF cookie before POST
  const res = await fetch(`${API_URL}/notes`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, category, content })
  });
  return res.json();
}

export async function signUp(name, email, password) {
  const res = await fetch(`${API_URL}/users`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  return res.json();
}

export async function login(email, password) {
   await getCsrfCookie(); // ✅ Get CSRF cookie before POST
  const res = await fetch(`${API_URL}/login`, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return res.json();
}
const NoteState = (props) => {
  const state = [
    {
      "id": 10,
      "title": "Git Version Control",
      "user_id": 2,
      "category": "reading",
      "created_at": "2025-08-11",
      "updated_at": "2025-08-11T04:50:43.000000Z",
      "content": "Git is a version control tool that helps you manage your source code better. It doesn't have a direct relationship with ReactJS. But it helps if you learn its basic uses so you can take advantage of the development ecosystem."
    },
    {
      "id": 9,
      "title": "useContext hook",
      "user_id": 2,
      "category": null,
      "created_at": "2025-08-11",
      "updated_at": "2025-08-11T04:48:54.000000Z",
      "content": "Looking at the example above, the render props pattern for consuming context may look a bit strange to you. Another way of consuming context became available in React 16.8 with the arrival of React hooks. We can now consume context with the useContext hook.Instead of using render props, we can pass the entire context object to React.useContext() to consume context at the top of our component."
    }
  ]


  return (
    <>
      <NoteContext.Provider value={state} >
        {props.children}
      </NoteContext.Provider>
    </>
  );
}

export default NoteState
