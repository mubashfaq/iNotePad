import { Save, X, Edit3 } from 'lucide-react'

function EditNoteModal({ show, onClose, onSave, noteData, setNoteData }) {
  if (!show) {
    return null
  }

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-header">
          <h2 className="modal-title">
            <Edit3 className="modal-icon" />
            Edit Note
          </h2>
          <button onClick={onClose} className="modal-close-btn">
            <X className="modal-close-icon" />
          </button>
        </div>
        <div className="modal-content">
          <div className="form-group">
            <label className="form-label">Title</label>
            <input
              type="text"
              placeholder="Enter note title..."
              value={noteData.title}
              onChange={(e) => setNoteData({ ...noteData, title: e.target.value })}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Category</label>
            <input
              type="text"
              placeholder="Enter category (optional)..."
              value={noteData.category}
              onChange={(e) => setNoteData({ ...noteData, category: e.target.value })}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label className="form-label">Content</label>
            <textarea
              placeholder="Write your note here..."
              value={noteData.content}
              onChange={(e) => setNoteData({ ...noteData, content: e.target.value })}
              className="form-textarea"
              rows="8"
            />
          </div>
          <div className="modal-actions">
            <button onClick={onSave} className="btn btn-primary">
              <Save className="btn-icon" />
              Save Changes
            </button>
            <button onClick={onClose} className="btn btn-secondary">
              <X className="btn-icon" />
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditNoteModal