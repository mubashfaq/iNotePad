import { FileText, Search, PlusCircle } from 'lucide-react';
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import NoteContext from '../Context/NoteContext';
import Notes from './Notes';

function NoteList() {
  const { notes, setNotes, loading, handleDeleteFromState } = useContext(NoteContext);

  if (loading) {
    return (
      <div className="loading-state">
        <p>Loading notes...</p>
      </div>
    );
  }

  // Add safety checks here
  const validNotes = Array.isArray(notes) ? notes.filter(note => note != null) : [];
  const Categories = [...new Set(
    validNotes
      .map(note => note.category)
      .filter(category => category != null && category.trim() !== '')
  )];

  return (
    <div className="notes-list-container">
      {/* Header */}
      <div className="notepad-header">
        <h1 className="notepad-title">
          <FileText className="notepad-icon" />
          My Notes ({validNotes.length})
        </h1>
        <p className="notepad-subtitle">Organize your thoughts and ideas</p>
      </div>

      {/* Add Note Button */}
      <div className="add-note-section">
        <Link to={'/addNote'} className="btn btn-primary btn-lg">
          <PlusCircle className="btn-icon" />
          Add New Note
        </Link>
      </div>

      {/* Search */}
      <div className="search-container">
        <div className="search-input-wrapper">
          <Search className="search-icon" />
          <input
            type="text"
            placeholder="Search notes by title, content, or category..."
            className="search-input"
          />
        </div>
      </div>

      {/* Categories */}
      {Categories.length > 0 && (
        <div className="categories-container">
          <p className="categories-label">Categories:</p>
          <div className="categories-list">
            {Categories.map(category => (
              <span key={category} className="category-badge">
                {category}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Notes Grid */}
      {validNotes.length === 0 ? (
        <div className="empty-state">
          <FileText className="empty-icon" />
          <h3 className="empty-title">No notes yet</h3>
          <p className="empty-subtitle">Start by creating your first note</p>
          <Link to={'/addNote'} className="btn btn-primary">
            <PlusCircle className="btn-icon" />
            Create First Note
          </Link>
        </div>
      ) : (
        <div className="notes-grid">
          {validNotes.map(note => (
            <Notes key={note.id} note={note} onDelete={handleDeleteFromState} onUpdate={(updatedNote) => {
              setNotes(prevNotes =>
                prevNotes.map(n => n.id === updatedNote.id ? updatedNote : n)
              );
            }} />
          ))}
        </div>
      )}
    </div>
  );
}

export default NoteList;