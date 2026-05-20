import { NavLink, Outlet } from "react-router-dom";

/*

  Questo componente è il layout principale dell'app.

  Contiene:
  - header
  - navigazione
  - area principale della pagina
  - footer

  La cosa importante è <Outlet />.

  Outlet è il punto in cui React Router inserisce il componente della rotta figlia corrente.

  Se l'URL è:
  /corsi

  dentro Outlet verrà mostrato Courses.

  Se l'URL è:
  /prodotti

  dentro Outlet verrà mostrato Products.
*/

function Layout() {
  return (
    <div className="app">
      <header className="site-header">
        <h1>Lezione React Router DOM</h1>

        <nav className="main-nav">
          {/*
            NavLink è simile a Link, ma sa se la rotta è attiva.
            Qui usiamo className come funzione:

            isActive === true  => aggiunge la classe "active"
            isActive === false => lascia solo "nav-link"
          */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/navigazione"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Navigazione
          </NavLink>

          <NavLink
            to="/corsi"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Corsi
          </NavLink>

          <NavLink
            to="/prodotti"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Prodotti
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Dashboard
          </NavLink>
        </nav>
      </header>

      <main className="page">
        <Outlet />
      </main>

      <footer className="site-footer">
        React Router DOM: rotte, navigazione, parametri, query string,
        annidamento e wildcard.
      </footer>
    </div>
  );
}

export default Layout;
