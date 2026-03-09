import NoteCard from '../components/NoteCard';

const Home = ({ notes, onDelete }) => {
  return (
    <div className="Welcome to Triumphant NoteBook app">
      <h2>My Notes ({notes.length})</h2>
      {notes.length === 0 ? (
        <p>No notes yet. Start by creating one!</p>
      ) : (
        <div className="notes-grid">
          {notes.map(note => (
            <NoteCard key={note.id} note={note} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;