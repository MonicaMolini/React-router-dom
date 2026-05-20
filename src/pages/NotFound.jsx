import { Link } from "react-router-dom";

/*
   Questa è la pagina 404 globale.

  In App.jsx viene collegata a:

  <Route path="*" element={<NotFound />} />

  path="*" significa:
  "qualsiasi percorso non intercettato dalle rotte precedenti".

  Va messa in fondo perché deve agire come ultima possibilità.
*/

function NotFound() {
  return (
    <section className="card">
      <h2>404 - Pagina non trovata</h2>

      <p>
        Questa pagina viene mostrata perché l'URL non corrisponde a nessuna
        rotta definita in App.jsx.
      </p>

      <pre>{`<Route path="*" element={<NotFound />} />`}</pre>

      <Link className="button" to="/">
        Torna alla home
      </Link>
    </section>
  );
}

export default NotFound;
