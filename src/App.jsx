import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import NavigationLesson from "./pages/NavigationLesson.jsx";
import Courses from "./pages/Courses.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import Products from "./pages/Products.jsx";
import DashboardLayout from "./pages/DashboardLayout.jsx";
import DashboardHome from "./pages/DashboardHome.jsx";
import DashboardSettings from "./pages/DashboardSettings.jsx";
import DashboardNotFound from "./pages/DashboardNotFound.jsx";
import NotFound from "./pages/NotFound.jsx";

/*
In App.jsx definiamo tutte le rotte dell'applicazione.

  <Routes>
    <Route />
  </Routes>

  Routes contiene tutte le possibili rotte.
  Route associa un path a un componente.

  Esempio:
  path="/corsi"        => mostra il componente Courses
  path="/corsi/:id"    => mostra il componente CourseDetail e recupera "id" dall'URL

*/

function App() {
  return (
    <Routes>
      {/*
        ROTTA PADRE PRINCIPALE

        path="/" indica la radice del sito.
        element={<Layout />} indica che il componente Layout sarà il contenitore comune.

        ND: Tutte le rotte figlie verranno renderizzate dentro <Outlet /> presente in Layout.jsx.
      */}
      <Route path="/" element={<Layout />}>
        {/*
          ROTTA INDEX

          La rotta index è la pagina predefinita della rotta padre.
          Qui significa: quando l'utente visita "/", mostra Home.
        */}
        <Route index element={<Home />} />

        {/* Rotta normale/statica */}
        <Route path="navigazione" element={<NavigationLesson />} />

        {/* Rotta normale/statica */}
        <Route path="corsi" element={<Courses />} />

        {/*
          ROTTA PARAMETRICA

          I due punti indicano un parametro dinamico.
          Quindi questa rotta prende URL come:

          /corsi/react
          /corsi/javascript
          /corsi/css

          Dentro CourseDetail.jsx leggeremo il parametro con useParams().
        */}
        <Route path="corsi/:courseId" element={<CourseDetail />} />

        {/*
          QUERY STRING

          Qui la rotta è semplicemente /prodotti.
          Eventuali filtri stanno dopo il punto interrogativo:

          /prodotti?categoria=frontend
          /prodotti?categoria=backend&prezzo=alto

          Dentro Products.jsx leggeremo questi valori con useSearchParams().
        */}
        <Route path="prodotti" element={<Products />} />

        {/*
          ROTTE ANNIDATE

          dashboard è una rotta padre.
          Dentro ha altre rotte figlie:

          /dashboard
          /dashboard/settings
          /dashboard/qualsiasi-cosa-che-non-esiste

          DashboardLayout.jsx deve contenere <Outlet />.
        */}
        <Route path="dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="settings" element={<DashboardSettings />} />

          {/* Wildcard annidata: intercetta rotte sbagliate SOLO dentro /dashboard */}
          <Route path="*" element={<DashboardNotFound />} />
        </Route>

        {/*
          REDIRECT

          Navigate serve per spostare l'utente da una rotta a un'altra.
          replace evita di lasciare la vecchia pagina nella cronologia del browser.
        */}
        <Route
          path="vecchia-dashboard"
          element={<Navigate to="/dashboard" replace />}
        />

        {/*
          ROTTA WILDCARD GLOBALE

          path="*" intercetta qualunque URL non gestito dalle rotte precedenti.

          Esempi:
          /ciao
          /pagina-che-non-esiste
          /errore/test

          È la classica pagina 404.
        */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
