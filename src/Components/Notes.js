import React from 'react';
import { Trash2, Edit3, } from 'lucide-react'
import { deleteNote } from '../Context/NoteState';



export default function Notes(props) {
  const { note, onDelete } = props;

  const handleDelete = async () => {
    try {
      const res = await deleteNote(note.id);
      if (res.success) {
        onDelete(note.id); // update state in parent
      } else {
        alert(res.message || 'Failed to delete note');
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong');
    }
  };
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
          <button onClick={handleDelete}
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
