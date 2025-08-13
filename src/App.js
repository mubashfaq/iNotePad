import './notepad-styles.css';
import './auth-styles.css';
import Navbar from './Components/Navbar';
import NoteState from './Context/NoteState';
import AddNote from './Components/AddNote';
import NoteList from './Components/NoteList';
import LoginPage from './Components/auth/Login';
import SignupPage from './Components/auth/SignUp';
import StartPage from './Components/StartPage';
import ProtectedRoute from './Components/ProtectedRoute';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import AlertState from './Context/AlertState';
import Alert from './Components/Alert';

function AppLayout() {
  const location = useLocation();
  const hideNavbar = location.pathname === '/login' || location.pathname === '/signUp';

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Alert />
      <Routes>
        <Route path="/start" element={<StartPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signUp" element={<SignupPage />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <NoteList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/addNote"
          element={
            <ProtectedRoute>
              <AddNote />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <NoteState>
      <AlertState>
        <Router>
          <AppLayout />
        </Router>
      </AlertState>
    </NoteState>
  );
}

export default App;
