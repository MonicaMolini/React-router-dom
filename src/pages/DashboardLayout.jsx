import { NavLink, Outlet } from "react-router-dom";

/*
   Questo componente dimostra le rotte annidate.

  In App.jsx abbiamo:

  <Route path="dashboard" element={<DashboardLayout />}>
    <Route index element={<DashboardHome />} />
    <Route path="settings" element={<DashboardSettings />} />
  </Route>

  DashboardLayout è la rotta padre.
  DashboardHome e DashboardSettings sono rotte figlie.

  Anche qui serve Outlet:
  è il punto in cui verrà mostrata la pagina figlia.
*/

function DashboardLayout() {
  return (
    <section className="card">
      <h2>Rotte annidate</h2>

      <p>
        Le rotte annidate servono quando più pagine condividono lo stesso
        contenitore. Per esempio: dashboard, area riservata, pannello admin,
        profilo utente.
      </p>

      <nav className="sub-nav">
        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Panoramica
        </NavLink>

        <NavLink
          to="/dashboard/settings"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Impostazioni
        </NavLink>

        <NavLink
          to="/dashboard/rotta-sbagliata"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Errore interno
        </NavLink>
      </nav>

      <div className="nested-box">
        <Outlet />
      </div>
    </section>
  );
}

export default DashboardLayout;
