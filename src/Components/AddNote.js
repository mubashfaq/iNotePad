import { PlusCircle, Save, X } from 'lucide-react';
import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import NoteContext from '../Context/NoteContext';
import AlertContext from '../Context/AlertContext';

export default function AddNote() {
  const navigate = useNavigate();
  const { addNote } = useContext(NoteContext); // ✅ use addNote from context
  const {showAlert} = useContext(AlertContext);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim() || !content.trim() || !category.trim()) {
      showAlert("Title and content are required!","danger");
      return;
    }

    try {
      const res = await addNote(title, category, content); // ✅ call context function
      if (res.success) {
        showAlert("Note Created Successfully","success");
        navigate("/");
      } else {
        showAlert("Failed to create note","danger");
      }
    } catch (error) {
      console.error("Error creating note:", error);
    }
  }

  return (
    <div className="note-form-card">
      <div className="note-form-header">
        <h2 className="form-title">
          <PlusCircle className="form-icon" />
          Create New Note
        </h2>
        <p className="form-subtitle">Add a new note to your collection</p>
      </div>

      <div className="note-form-content">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input
              type="text"
              placeholder="Enter note title..."
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Category</label>
            <input
              type="text"
              placeholder="Enter category..."
              className="form-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Content</label>
            <textarea
              placeholder="Write your note here..."
              className="form-textarea"
              rows="8"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>

          <div className="form-actions">
            <button className="btn btn-primary" type="submit">
              <Save className="btn-icon" />
              Save Note
            </button>
            <Link to="/" className="btn btn-secondary">
              <X className="btn-icon" />
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
