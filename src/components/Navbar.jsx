import CartWidget from './CartWidget.jsx';

const categorias = ['Fuerza', 'Cardio', 'Yoga', 'Deportes', 'Accesorios'];

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="navbar-brand">
        <span className="navbar-brand-icon" role="img" aria-label="Pesas">
          🏋️‍♂️
        </span>
        Equipo Deportivo
      </a>

      <ul className="navbar-categories">
        {categorias.map((categoria) => (
          <li key={categoria}>
            <a href={`#${categoria.toLowerCase()}`}>{categoria}</a>
          </li>
        ))}
      </ul>

      <CartWidget count={0} />
    </nav>
  );
}

export default Navbar;