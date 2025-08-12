import React, { useContext, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import NoteContext from '../Context/NoteContext';

export default function Navbar() {
  let location = useLocation()

  const { user, logout } = useContext(NoteContext);


  useEffect(() => {
    // console.log(location.pathname)

  }, [location]);
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">iNotePad</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className={`nav-link  ${location.pathname === "/" ? "active" : ""} `} aria-current="page" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link  ${location.pathname === "/addNote" ? "active" : ""} `} to="/addNote">Add Note</Link>
              </li>
            </ul>

            <div className="d-flex align-items-center">
              {user ? (
                <>
                  <span className="nav-link me-2">Hello, {user.name}</span>
                  <button className="btn btn-auth btn-danger" onClick={logout} >Logout</button>
                </>
              ) : (
                <>
                  <Link className='btn btn-auth btn-outline mx-1' to='/signUp'>Signup</Link>
                  <Link className='btn btn-auth btn-primary' to='/login'>Login</Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}
