import Navbar from './components/Navbar.jsx';
import ItemListContainer from './components/ItemListContainer.jsx';
import './App.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="app-main">
        <ItemListContainer greeting="¡Bienvenidos a nuestra tienda de equipo deportivo!" />
      </main>
    </div>
  );
}

export default App;