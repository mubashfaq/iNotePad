import { Save, X, Edit3 } from 'lucide-react';
import { useState, useEffect, useContext } from 'react';
import { createPortal } from 'react-dom';
import { updateNote } from '../Context/NoteState';
import AlertContext from '../Context/AlertContext';

function EditNoteModal({ isOpen, isClose, note, onSave }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [content, setContent] = useState('');
  const { showAlert } = useContext(AlertContext);

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setCategory(note.category || '');
      setContent(note.content || '');
    }
  }, [note]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSave = async () => {
    try {
      const res = await updateNote(note.id, title, category, content);
      if (res.success) {
        // Call parent function to update notes without refresh
        if (onSave) {
          onSave(res.note);
        }
        isClose();

      } else {
        showAlert('Update failed', "danger")
      }
    } catch (error) {
      showAlert('Error updating note:', "danger")
    }
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      isClose();
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div
      className="modal-overlay"
      onClick={handleOverlayClick}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '20px'
      }}
    >
      <div
        className="modal-card"
        style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          maxWidth: '550px',
          width: '100%',
          maxHeight: '100vh',
          overflow: 'auto',
          position: 'relative'
        }}
      >
        <div className="modal-header" style={{ padding: '20px', color: 'white', backgroundColor: '#4f46e5', borderBottom: '1px solid #e5e5e5' }}>
          <h2 className="modal-title" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Edit3 className="modal-icon" />
            Edit Note
          </h2>
          <button
            onClick={isClose}
            style={{
              position: 'absolute',
              top: '15px',
              right: '15px',
              color: 'white',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '5px'
            }}
          >
            <X />
          </button>
        </div>

        <div className="modal-content" style={{ padding: '20px' }}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Title</label>
            <input
              type="text"
              placeholder="Enter note title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Category</label>
            <input
              type="text"
              placeholder="Enter category..."
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Content</label>
            <textarea
              placeholder="Write your note here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows="8"
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px',
                resize: 'vertical',
                minHeight: '150px'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button
              onClick={handleSave}
              className='btn btn-primary btn-auth'
            >
              <Save size={16} />
              Save Changes
            </button>
            <button
              onClick={isClose}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 16px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer'
              }}
            >
              <X size={16} />
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default EditNoteModal;
