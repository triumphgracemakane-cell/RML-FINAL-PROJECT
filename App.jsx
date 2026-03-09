import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';


const Home = () => {
  return (
    <div className="container">
      <h1>Triumphant Notebook App</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/create">New Note</Link>
        <Link to="/about">About</Link>
      </nav>
      <div className="content-area">
        <h2>Welcome to Triumphant Notebook App</h2>
        <p>Here, you organize your thoughts daily.</p>
        <div className="action-cards">
          <Link to="/create" className="card-link">Start a New Note →</Link>
        </div>
      </div>
    </div>
  );
};


const About = () => {
  return (
    <div className="container">
      <h1>Triumphant Notebook App</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/create">New Note</Link>
        <Link to="/about">About</Link>
      </nav>
      <div className="content-area">
        <h2>About this application</h2>
        <p>This application is built for you to organise your daily thoughts, your plans and any other thing. This application was built by Engr Grace.</p>
        <p>Focused on clean UI and responsive design using React and CSS.</p>
      </div>
    </div>
  );
};


const CreateNote = () => {
  return (
    <div className="container">
      <h1>Triumphant Notebook App</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/create">New Note</Link>
        <Link to="/about">About</Link>
      </nav>
      <div className="form-section">
        <h2>Add a New Note</h2>
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Note Title" className="note-input" />
          <textarea placeholder="Write your note here..." className="note-textarea"></textarea>
          <button type="submit" className="save-btn">Save Note</button>
        </form>
      </div>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateNote />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;