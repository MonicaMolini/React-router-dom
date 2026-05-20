/*
  Questa è una rotta figlia della dashboard.

  URL:
  /dashboard/settings

  In App.jsx è definita così:

  <Route path="settings" element={<DashboardSettings />} />

  Nota:
  non scriviamo "/dashboard/settings" dentro la rotta figlia.
  Scriviamo solo "settings", perché il path del padre viene già ereditato.
*/

function DashboardSettings() {
  return (
    <section>
      <h3>Impostazioni dashboard</h3>

      <p>
        Questa pagina è figlia della rotta dashboard. Il layout resta lo stesso,
        ma cambia il contenuto dentro Outlet.
      </p>

      <pre>
        {`<Route path="dashboard" element={<DashboardLayout />}>
  <Route path="settings" element={<DashboardSettings />} />
</Route>`}
      </pre>
    </section>
  );
}

export default DashboardSettings;
