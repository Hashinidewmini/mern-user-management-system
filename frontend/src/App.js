import { useNavigate } from 'react-router-dom';
import './App.css';

function App() { //functional component

  const navigate = useNavigate(); //This gives function to change pages

  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to Hashini Vlog</h1>
        <button className ="users-button" onClick={() => navigate('/users')}>Users</button>
      </header>
    </div>
  );
}

export default App;
