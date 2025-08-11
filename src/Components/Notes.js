import React from 'react';
import { Trash2, Edit3, } from 'lucide-react'


export default function Notes(props) {
  const { note } = props;
  return (
    <div key={note.id} className="note-card">
      <div className="note-header">
        <h3 className="note-title">{note.title}</h3>
        <span className="note-category">{note.category ? note.category : 'No category'}</span>
      </div>
      <div className="note-content">
        <p className="note-text">{note.content}</p>
        <div className="note-dates">
          <span>Created: {note.created_at}</span>
          {note.updated_at !== note.created_at && (
            <span>Updated: {note.updated_at}</span>
          )}
        </div>
        <div className="note-actions">
          <button
            className="btn btn-outline btn-sm"
          >
            <Edit3 className="btn-icon" />
            Edit
          </button>
          <button
            className="btn btn-danger btn-sm"
          >
            <Trash2 className="btn-icon" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
