import logo from './logo.svg';
import './App.css';
import Addition from './components/Addition';
import Increment from './components/Increment';
import Login from './components/Login';
import AcademicUnit from './components/AcademicUnit';

function App() {
  return (
    <div className="App">
      {/*<header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>*/}
      {/* <Addition /> */}
      {/* <Increment /> */}
      {/* <Login /> */}
      <AcademicUnit />

    </div>
  );
}

export default App;
