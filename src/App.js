import './notepad-styles.css';
import './auth-styles.css';
import Navbar from './Components/Navbar';
import NoteState from './Context/NoteState';
import AddNote from './Components/AddNote';
import NoteList from './Components/NoteList';
import LoginPage from './Components/auth/Login';
import SignupPage from './Components/auth/SignUp';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

function AppLayout() {
  const location = useLocation();

  // Hide Navbar on login and signup pages
  const hideNavbar = location.pathname === '/login' || location.pathname === '/signUp';

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path='/' element={<NoteList />} />
        <Route path='/addNote' element={<AddNote />} />
        <Route path='/signUp' element={<SignupPage />} />
        <Route path='/login' element={<LoginPage />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <NoteState>
      <Router>
        <AppLayout />
      </Router>
    </NoteState>
  );
}

export default App;
