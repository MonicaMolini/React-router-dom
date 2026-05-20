/*
  Questa è la rotta index della dashboard.

  Significa che viene mostrata quando l'utente visita:

  /dashboard

  Non serve scrivere path="".
  In App.jsx si usa:

  <Route index element={<DashboardHome />} />
*/

function DashboardHome() {
  return (
    <section>
      <h3>Panoramica dashboard</h3>

      <p>
        Questa è la pagina predefinita della dashboard. Viene caricata perché in
        App.jsx è stata definita come rotta index.
      </p>

      <pre>
        {`<Route path="dashboard" element={<DashboardLayout />}>
  <Route index element={<DashboardHome />} />
</Route>`}
      </pre>
    </section>
  );
}

export default DashboardHome;
