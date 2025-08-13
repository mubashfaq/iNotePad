import React, { useState, useContext } from 'react';
import { Trash2, Edit3, } from 'lucide-react'
import { deleteNote } from '../Context/NoteState';
import EditNoteModal from './EditNote';
import AlertContext from '../Context/AlertContext';



export default function Notes(props) {
  const { note, onDelete } = props;
  const { showAlert } = useContext(AlertContext);

  const [selectedNote, setSelectedNote] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const openEditModal = (note) => {
    setSelectedNote(note);
    setIsEditModalOpen(true);
  }

  const closeEditModal = () => {
    setSelectedNote(null);
    setIsEditModalOpen(false);
  }

  const handleDelete = async () => {
    try {
      const res = await deleteNote(note.id);
      if (res.success) {
        onDelete(note.id); // update state in parent
        showAlert('Note delete successfully!', "success");
      } else {
        showAlert('Failed to delete note.', "danger");
      }
    } catch (error) {
      showAlert('Something went wrong', 'danger');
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
          <button onClick={() => openEditModal(note)}
            className="btn btn-auth btn-outline btn-sm"
          >
            <Edit3 className="btn-icon" />
            Edit

          </button>
          <button onClick={handleDelete}
            className="btn btn-auth btn-danger btn-sm"
          >
            <Trash2 className="btn-icon" />
            Delete
          </button>
        </div>
      </div>
      <EditNoteModal
        isOpen={isEditModalOpen}
        note={selectedNote}
        isClose={closeEditModal}
        onSave={(updatedNote) => {
          props.onUpdate(updatedNote); // Call parent’s updater
        }}
      />


    </div>
  );
}
