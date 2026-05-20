import { Link } from "react-router-dom";

/*
  Pagina introduttiva.

  Qui usiamo Link per spostarci tra le pagine senza ricaricare il browser.

  Differenza importante:

  <a href="/corsi">Corsi</a>
  ricarica la pagina.

  <Link to="/corsi">Corsi</Link>
  cambia rotta lasciando React attivo.
*/

function Home() {
  return (
    <section className="card">
      <h2>Home</h2>

      <p>
        In una Single Page Application React, la navigazione tra pagine viene
        gestita lato client. React Router DOM controlla l'URL e decide quale
        componente mostrare.
      </p>

      <h3>Cosa vediamo in questa mini-app</h3>

      <ul>
        <li>Definizione delle rotte in App.jsx</li>
        <li>Navigazione con Link e NavLink</li>
        <li>Rotte parametriche con useParams</li>
        <li>Query string con useSearchParams</li>
        <li>Rotte annidate con Outlet</li>
        <li>Rotte wildcard con path="*"</li>
      </ul>

      <div className="actions">
        <Link className="button" to="/corsi">
          Vai ai corsi
        </Link>

        <Link className="button secondary" to="/prodotti?categoria=frontend">
          Esempio query string
        </Link>
      </div>
    </section>
  );
}

export default Home;
