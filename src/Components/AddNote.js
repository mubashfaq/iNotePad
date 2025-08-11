import { PlusCircle, Save, X } from 'lucide-react';
import React, { useState} from 'react';
import { Link } from 'react-router-dom';
import { createNote } from '../Context/NoteState';

export default function AddNote() {
  
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    // Basic validation
    if (!title.trim() || !content.trim()) {
      alert("Title and content are required!");
      return;
    }

    try {
      let data = await createNote(title, category, content);
      console.log("Note created:", data);

      // Reset form
      setTitle("");
      setContent("");
      setCategory("");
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
              placeholder="Enter category (optional)..."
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
