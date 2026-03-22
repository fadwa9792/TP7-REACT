import JSXDemo from './JSXDemo';
import ButtonWithLogging from './ButtonWithLogging';
import DataLoader from './DataLoader';
import './App.css';

function App() {
  return (
    <div className="app">
      <div className="container">
        <h1>TP JSX et Composition</h1>

        <section>
          <h2>JSX Demo</h2>
          <JSXDemo />
        </section>

        <section>
          <h2>HOC (withLogging)</h2>
          <ButtonWithLogging 
            label="Cliquer ici"
            onClick={() => alert("Bouton cliqué !")}
          />
        </section>

        <section>
          <h2>Render Props</h2>
          <DataLoader
            render={(data) => (
              <ul>
                {data.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            )}
          />
        </section>
      </div>
    </div>
  );
}

export default App;