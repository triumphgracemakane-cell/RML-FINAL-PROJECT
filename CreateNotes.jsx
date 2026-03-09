import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateNote = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return alert("Please fill in all fields");

    const newNote = {
      id: Date.now(),
      title,
      content,
      date: new Date().toLocaleDateString()
    };

    onAdd(newNote);
    navigate('/'); 
  };

  return (
    <div className="create-note">
      <h2>Add a New Note</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Note Title" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea 
          placeholder="Write a note here..." 
          value={content}
          onChange={(e) => setContent(e.target.value)}
        ></textarea>
        <button type="submit">Save Note</button>
      </form>
    </div>
  );
};

export default CreateNote;