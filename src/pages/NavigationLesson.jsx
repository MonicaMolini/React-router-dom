import { Link, NavLink, useNavigate } from "react-router-dom";

/*
    Qui vediamo tre modi per navigare.

  1. Link
     Serve per creare collegamenti interni.
     Non ricarica la pagina.

  2. NavLink
     Come Link, ma permette di sapere se il link è attivo.
     È utile nei menu.

  3. useNavigate
     Serve quando vogliamo navigare dopo un'azione JavaScript.
     Esempi:
     - dopo un login
     - dopo un salvataggio
     - dopo un click gestito da una funzione
*/

function NavigationLesson() {
  const navigate = useNavigate();

  function goToDashboard() {
    navigate("/dashboard");
  }

  function goBack() {
    navigate(-1);
  }

  return (
    <section className="card">
      <h2>Navigazione</h2>

      <p>
        React Router DOM evita il refresh completo della pagina. Quando
        navighiamo, cambia l'URL e React mostra il componente corretto.
      </p>

      <h3>Link</h3>

      <p>
        Link si usa al posto del tag a quando dobbiamo navigare dentro una app
        React.
      </p>

      <pre>{`<Link to="/corsi">Vai ai corsi</Link>`}</pre>

      <Link className="button" to="/corsi">
        Vai ai corsi
      </Link>

      <h3>NavLink</h3>

      <p>
        NavLink è utile nei menu perché può ricevere uno stile diverso quando la
        rotta è attiva.
      </p>

      <pre>
        {`<NavLink
  to="/prodotti"
  className={({ isActive }) =>
    isActive ? "active" : ""
  }
>
  Prodotti
</NavLink>`}
      </pre>

      <NavLink
        to="/prodotti"
        className={({ isActive }) =>
          isActive ? "button active-button" : "button secondary"
        }
      >
        Vai ai prodotti
      </NavLink>

      <h3>useNavigate</h3>

      <p>
        useNavigate si usa quando vogliamo spostare l'utente tramite una
        funzione.
      </p>

      <div className="actions">
        <button className="button" onClick={goToDashboard}>
          Vai alla dashboard
        </button>

        <button className="button secondary" onClick={goBack}>
          Torna indietro
        </button>
      </div>
    </section>
  );
}

export default NavigationLesson;
