import { Link } from "react-router-dom";

/*
  Questa è una wildcard annidata.

  Intercetta errori solo dentro /dashboard.

  Esempio:
  /dashboard/ciao
  /dashboard/prova
  /dashboard/qualcosa-che-non-esiste

  Non intercetta invece:
  /pagina-sbagliata

  perché quella viene gestita dalla wildcard globale in NotFound.jsx.
*/

function DashboardNotFound() {
  return (
    <section>
      <h3>Pagina dashboard non trovata</h3>

      <p>
        La rotta richiesta non esiste dentro la dashboard, ma siamo ancora nel
        layout della dashboard.
      </p>

      <Link className="button" to="/dashboard">
        Torna alla dashboard
      </Link>
    </section>
  );
}

export default DashboardNotFound;
