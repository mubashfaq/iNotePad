// Components/StartPage.js
import React from "react";
import { Link } from "react-router-dom";

export default function StartPage() {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center" style={{ height: "80vh" }}>
      <h1>Welcome to iNotePad 📓</h1>
      <p>Please log in to view your notes.</p>
      <Link to="/login" className="btn btn-primary mt-3">Login</Link>
    </div>
  );
}
