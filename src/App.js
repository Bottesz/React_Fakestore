
import './App.css';
import TermekUrlap from './components/admin/TermekUrlap';
import TermekekAdmin from './components/admin/TermekekAdmin';



function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>FakeStore</h1>

      </header>

      <section>
        <TermekUrlap/>
      </section>
        <article>
          
            <TermekekAdmin />
          
        </article>      
    </div>
  );
}

export default App;
