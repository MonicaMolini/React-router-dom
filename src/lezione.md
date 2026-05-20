# Primi concetti

Partiamo dal concetto più semplice: in React non abbiamo davvero tante pagine HTML separate, ma una sola applicazione che cambia contenuto in base all’URL.

Tramite React Router DOM simuliamo una navigazione simile a quella di un sito multipagina, ma senza ricaricare continuamente il browser.

---

# 1. Partiamo da un problema

In un sito tradizionale, ogni pagina è spesso un file diverso.

Esempio:

```txt
/index.html
/about.html
/contatti.html
/prodotti.html
```

Quando clicchiamo su un link, il browser chiede al server una nuova pagina.

Esempio:

```html
<a href="/contatti.html">Contatti</a>
```

Il browser ricarica tutto e mostra il nuovo documento HTML.

In React, invece, di solito costruiamo tutto su una singola pagina che, tramite Javascript, cambia il suo contenuto in modo dinamico.
React Router DOM serve proprio a questo: guardare l’URL e decidere quale componente React mostrare.

---

# 2. Cos’è una Single Page Application

Una Single Page Application, spesso abbreviata in SPA, è un’applicazione web in cui il browser carica una pagina principale e poi React aggiorna il contenuto senza richiedere ogni volta un nuovo file HTML.

In un progetto Vite React, la pagina HTML principale è quasi sempre:

```txt
index.html
```

Dentro `index.html` troviamo:

```html
<div id="root"></div>
```

React monta tutta l’applicazione dentro quel div.

Quindi React Router DOM non crea davvero nuove pagine HTML. Cambia il componente renderizzato in base all’URL.

Esempio concettuale:

```txt
/               => mostra Home
/corsi          => mostra Courses
/corsi/react    => mostra CourseDetail
/dashboard      => mostra Dashboard
/prova-sbagliata => mostra NotFound
```

---

# 3. Cos’è React Router DOM

React Router DOM è una **libreria** che permette di gestire il routing in un’app React.

Il routing è il sistema che collega un URL a un contenuto.

In pratica:

```txt
URL visitato dall’utente  =>  componente React da mostrare
```

Esempio:

```jsx
<Route path="/corsi" element={<Courses />} />
```

Significa:

```txt
Quando l’utente visita /corsi, mostra il componente Courses.
```

---

# 4. Installazione

In un progetto React con Vite, installiamo React Router DOM con:

```bash
npm install react-router-dom
```

Dopo l’installazione possiamo importare i componenti e gli hook necessari.

Esempio:

```jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
```

---

# 5. BrowserRouter

Per usare React Router DOM, l’app deve essere avvolta dentro `BrowserRouter`.

Nel progetto lo facciamo in `main.jsx`.

Esempio:

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
```

`BrowserRouter` permette a React Router di leggere l’URL del browser e modificare la navigazione senza ricaricare la pagina.

Senza `BrowserRouter`, componenti come `Routes`, `Route`, `Link`, `NavLink`, `useNavigate`, `useParams` e `useSearchParams` non funzionano correttamente.

---

# 6. Routes e Route

Le rotte si definiscono con `Routes` e `Route`.

Esempio base:

```jsx
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/corsi" element={<Courses />} />
      <Route path="/contatti" element={<Contacts />} />
    </Routes>
  );
}
```

`Routes` è il contenitore generale delle rotte.

`Route` definisce una singola rotta.

Ogni `Route` ha almeno due elementi fondamentali:

```jsx
<Route path="/corsi" element={<Courses />} />
```

`path` indica l’URL.

`element` indica il componente da mostrare.

Quindi:

```txt
/corsi => Courses
```

---

# 7. La rotta Home

La rotta principale di un sito è di solito `/`.

Esempio:

```jsx
<Route path="/" element={<Home />} />
```

Questa rotta viene mostrata quando l’utente visita:

```txt
http://localhost:5173/
```

Nel nostro progetto, però, abbiamo una struttura leggermente più evoluta: usiamo una rotta padre con un layout.

---

# 8. Layout comune

Molte pagine condividono elementi comuni:

- header
- menu di navigazione
- footer
- contenitore principale

Invece di ripetere header e footer in ogni pagina, creiamo un componente `Layout`.

Esempio:

```jsx
function Layout() {
  return (
    <div>
      <header>Header del sito</header>

      <main>{/* qui apparirà la pagina corrente */}</main>

      <footer>Footer del sito</footer>
    </div>
  );
}
```

Però il layout deve sapere dove mostrare la pagina corrente. Per questo serve `Outlet`.

---

# 9. Outlet

`Outlet` è un segnaposto.

Dice a React Router:

```txt
Qui dentro devi mostrare la rotta figlia attualmente attiva.
```

Esempio:

```jsx
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div>
      <header>Header</header>

      <main>
        <Outlet />
      </main>

      <footer>Footer</footer>
    </div>
  );
}
```

Se l’utente visita `/corsi`, dentro `Outlet` verrà mostrato il componente `Courses`.

Se l’utente visita `/prodotti`, dentro `Outlet` verrà mostrato il componente `Products`.

---

# 10. Rotte figlie

Nel nostro progetto, il layout viene usato così:

```jsx
<Route path="/" element={<Layout />}>
  <Route index element={<Home />} />
  <Route path="corsi" element={<Courses />} />
  <Route path="prodotti" element={<Products />} />
</Route>
```

Qui abbiamo una rotta padre:

```jsx
<Route path="/" element={<Layout />}>
```

E poi diverse rotte figlie:

```jsx
<Route index element={<Home />} />
<Route path="corsi" element={<Courses />} />
<Route path="prodotti" element={<Products />} />
```

La rotta padre mostra `Layout`.

Le rotte figlie vengono mostrate dentro l’`Outlet` presente in `Layout`.

---

# 11. Rotta index

Dentro una rotta padre possiamo definire una rotta `index`.

Esempio:

```jsx
<Route index element={<Home />} />
```

Significa:

```txt
Quando l’utente visita esattamente la rotta padre, mostra questo componente.
```

Nel nostro caso:

```jsx
<Route path="/" element={<Layout />}>
  <Route index element={<Home />} />
</Route>
```

Significa:

```txt
Quando l’utente visita /, mostra Home dentro Layout.
```

La rotta `index` non ha un `path`, perché rappresenta la pagina predefinita della rotta padre.

---

# 12. Path assoluti e path relativi

Quando una rotta è figlia di un’altra rotta, il suo path è relativo al path del padre.

Esempio:

```jsx
<Route path="/" element={<Layout />}>
  <Route path="corsi" element={<Courses />} />
</Route>
```

La rotta figlia ha:

```jsx
path = "corsi";
```

ma l’URL completo sarà:

```txt
/corsi
```

Non serve scrivere:

```jsx
path = "/corsi";
```

Dentro le rotte annidate, di solito si scrivono path relativi.

Altro esempio:

```jsx
<Route path="dashboard" element={<DashboardLayout />}>
  <Route path="settings" element={<DashboardSettings />} />
</Route>
```

L’URL completo sarà:

```txt
/dashboard/settings
```

---

# 13. Link

In React Router DOM non si usa normalmente il tag `a` per la navigazione interna.

Il tag `a` funziona, ma ricarica la pagina.

Esempio tradizionale:

```html
<a href="/corsi">Vai ai corsi</a>
```

In una SPA React, è meglio usare `Link`.

Esempio:

```jsx
import { Link } from "react-router-dom";

<Link to="/corsi">Vai ai corsi</Link>;
```

`Link` cambia URL senza ricaricare tutta la pagina.

Quindi:

```txt
<a href="">      => navigazione tradizionale, ricarica pagina
<Link to="">     => navigazione React, non ricarica pagina
```

---

# 14. NavLink

`NavLink` è simile a `Link`, ma ha una funzione in più: sa se la rotta è attiva.

È molto utile nei menu di navigazione.

Esempio:

```jsx
import { NavLink } from "react-router-dom";

<NavLink
  to="/corsi"
  className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
>
  Corsi
</NavLink>;
```

Qui React Router controlla se l’URL attuale corrisponde a `/corsi`.

Se sì, `isActive` vale `true`.

Se no, `isActive` vale `false`.

Questo permette di applicare una classe CSS diversa al link attivo.

---

# 15. Il problema della Home sempre attiva

Quando usiamo `NavLink` per la home, conviene aggiungere `end`.

Esempio:

```jsx
<NavLink
  to="/"
  end
  className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
>
  Home
</NavLink>
```

Perché serve `end`?

Perché `/` è l’inizio di tutte le rotte.

Questi URL iniziano tutti con `/`:

```txt
/
/corsi
/prodotti
/dashboard
```

Senza `end`, la home potrebbe risultare attiva anche quando siamo in altre pagine.

Con `end`, diciamo:

```txt
La home è attiva solo quando l’URL è esattamente /.
```

---

# 16. useNavigate

`useNavigate` serve per spostare l’utente tramite JavaScript.

Si usa quando la navigazione deve avvenire dopo un’azione.

Esempi:

- dopo un login
- dopo un logout
- dopo il salvataggio di un form
- dopo un click gestito da una funzione
- dopo un controllo condizionale

Esempio:

```jsx
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  function handleLogin() {
    // controllo login...
    navigate("/dashboard");
  }

  return <button onClick={handleLogin}>Login</button>;
}
```

Quando l’utente clicca, viene portato su:

```txt
/dashboard
```

Possiamo anche tornare indietro nella cronologia:

```jsx
navigate(-1);
```

Questo è simile al tasto “indietro” del browser.

---

# 17. Rotte parametriche

Le rotte parametriche servono quando una parte dell’URL è variabile.

Esempio:

```txt
/corsi/react
/corsi/javascript
/corsi/html-css
```

Tutte queste pagine hanno la stessa struttura, ma cambiano i dati.

Non avrebbe senso creare manualmente una rotta per ogni corso:

```jsx
<Route path="/corsi/react" element={<ReactCourse />} />
<Route path="/corsi/javascript" element={<JavascriptCourse />} />
<Route path="/corsi/html-css" element={<HtmlCssCourse />} />
```

Molto meglio usare una rotta parametrica:

```jsx
<Route path="corsi/:courseId" element={<CourseDetail />} />
```

I due punti indicano che quella parte dell’URL è dinamica.

```txt
:couseId => parametro dinamico
```

Esempio:

```txt
/corsi/react       => courseId = "react"
/corsi/javascript  => courseId = "javascript"
/corsi/html-css    => courseId = "html-css"
```

---

# 18. useParams

Per leggere un parametro dinamico dentro il componente, usiamo `useParams`.

Esempio:

```jsx
import { useParams } from "react-router-dom";

function CourseDetail() {
  const { courseId } = useParams();

  return <h1>Corso: {courseId}</h1>;
}
```

Se l’utente visita:

```txt
/corsi/react
```

`courseId` vale:

```txt
react
```

Quindi il componente mostra:

```txt
Corso: react
```

---

# 19. Parametri e dati

Il parametro preso dall’URL spesso serve per cercare un dato.

Esempio:

```jsx
const courses = {
  react: {
    title: "React",
    description: "Componenti, props, state e router.",
  },
  javascript: {
    title: "JavaScript",
    description: "Variabili, funzioni, array, oggetti e DOM.",
  },
};
```

Nel componente:

```jsx
const { courseId } = useParams();
const course = courses[courseId];
```

Se `courseId` è `"react"`, allora:

```jsx
courses["react"];
```

restituisce:

```js
{
  title: "React",
  description: "Componenti, props, state e router."
}
```

Questo è il principio base delle pagine dettaglio.

---

# 20. Gestire un parametro non valido

L’utente potrebbe visitare:

```txt
/corsi/qualcosa-che-non-esiste
```

La rotta esiste, perché corrisponde a:

```jsx
/corsi/:courseId
```

Però il dato non esiste.

Quindi è buona pratica gestire questo caso.

Esempio:

```jsx
if (!course) {
  return <h1>Corso non trovato</h1>;
}
```

Questa non è una 404 globale del router. È una gestione interna del componente.

La rotta è valida, ma il contenuto richiesto non è disponibile.

---

# 21. Query string

La query string è la parte dell’URL che viene dopo il punto interrogativo.

Esempio:

```txt
/prodotti?categoria=frontend&prezzo=alto
```

Qui abbiamo:

```txt
categoria = frontend
prezzo = alto
```

La query string è utile per rappresentare lo stato di una pagina.

Esempi tipici:

```txt
/prodotti?categoria=frontend
/prodotti?search=react
/blog?page=2
/catalogo?ordine=prezzo-crescente
/studenti?classe=fs37
```

---

# 22. Differenza tra parametro e query string

Una rotta parametrica identifica spesso una risorsa precisa.

Esempio:

```txt
/corsi/react
```

Qui stiamo chiedendo proprio il corso React.

Una query string, invece, spesso indica filtri o preferenze.

Esempio:

```txt
/prodotti?categoria=frontend
```

Qui stiamo sempre nella pagina prodotti, ma stiamo filtrando i risultati.

Differenza pratica:

```txt
/corsi/react
```

vuol dire:

```txt
Mostrami il dettaglio del corso React.
```

Mentre:

```txt
/prodotti?categoria=frontend
```

vuol dire:

```txt
Mostrami la pagina prodotti, filtrata per categoria frontend.
```

---

# 23. useSearchParams

Per leggere e modificare la query string usiamo `useSearchParams`.

Esempio:

```jsx
import { useSearchParams } from "react-router-dom";

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("categoria");

  return <p>Categoria selezionata: {category}</p>;
}
```

Se l’URL è:

```txt
/prodotti?categoria=frontend
```

allora:

```jsx
searchParams.get("categoria");
```

restituisce:

```txt
frontend
```

---

# 24. Valori di fallback

Se un parametro non esiste nella query string, `get()` restituisce `null`.

Esempio:

```jsx
const category = searchParams.get("categoria");
```

Se l’URL è:

```txt
/prodotti
```

`category` sarà:

```txt
null
```

Per evitare problemi possiamo dare un valore predefinito:

```jsx
const category = searchParams.get("categoria") || "tutte";
```

Così, se manca il parametro, usiamo `"tutte"`.

---

# 25. Modificare la query string

`useSearchParams` restituisce anche `setSearchParams`.

Esempio:

```jsx
setSearchParams({
  categoria: "frontend",
});
```

L’URL diventa:

```txt
/prodotti?categoria=frontend
```

Questo permette di aggiornare filtri, ordinamenti e ricerche direttamente nell’URL.

---

# 26. Perché salvare i filtri nell’URL

Salvare i filtri nello state funziona, ma se aggiorniamo la pagina perdiamo tutto.

Esempio con state:

```jsx
const [category, setCategory] = useState("frontend");
```

Se facciamo refresh, lo stato torna al valore iniziale.

Con la query string invece:

```txt
/prodotti?categoria=frontend
```

il filtro resta nell’URL.

Vantaggi:

- l’utente può copiare il link
- il filtro resta anche dopo un refresh
- si può condividere una vista specifica
- il browser può gestire meglio avanti/indietro
- è utile per filtri, ricerca, tab e paginazione

---

# 27. Rotte annidate

Le rotte annidate servono quando alcune pagine condividono una struttura comune.

Esempio:

```txt
/dashboard
/dashboard/settings
/dashboard/profile
/dashboard/stats
```

Tutte queste pagine potrebbero condividere:

- menu laterale
- titolo dell’area riservata
- layout dashboard
- pulsante logout

Invece di ripetere tutto, creiamo una rotta padre.

Esempio:

```jsx
<Route path="dashboard" element={<DashboardLayout />}>
  <Route index element={<DashboardHome />} />
  <Route path="settings" element={<DashboardSettings />} />
</Route>
```

`DashboardLayout` contiene la struttura comune.

`DashboardHome` e `DashboardSettings` cambiano in base all’URL.

---

# 28. Outlet nelle rotte annidate

Anche nelle rotte annidate serve `Outlet`.

Esempio:

```jsx
import { Outlet } from "react-router-dom";

function DashboardLayout() {
  return (
    <section>
      <h1>Dashboard</h1>

      <nav>{/* link dashboard */}</nav>

      <Outlet />
    </section>
  );
}
```

Se l’utente visita:

```txt
/dashboard
```

dentro `Outlet` appare `DashboardHome`.

Se visita:

```txt
/dashboard/settings
```

dentro `Outlet` appare `DashboardSettings`.

---

# 29. Rotta index annidata

Dentro la dashboard possiamo avere:

```jsx
<Route index element={<DashboardHome />} />
```

Questa pagina viene mostrata quando l’utente visita esattamente:

```txt
/dashboard
```

Senza rotta index, la dashboard mostrerebbe solo il layout padre, ma nessun contenuto figlio.

---

# 30. Wildcard

La wildcard si scrive così:

```jsx
<Route path="*" element={<NotFound />} />
```

L’asterisco significa:

```txt
Qualunque rotta non intercettata dalle altre.
```

Esempio:

```txt
/pagina-non-esistente
/errore
/ciao/prova
```

Se nessuna rotta corrisponde a questi URL, React Router mostra `NotFound`.

È la classica pagina 404.

---

# 31. Wildcard globale

Nel nostro progetto abbiamo:

```jsx
<Route path="*" element={<NotFound />} />
```

Questa è la wildcard globale.

Serve per intercettare tutte le rotte inesistenti dell’app.

Esempio:

```txt
/prova
/contatti-non-esiste
/qualsiasi-cosa
```

Tutte queste finiscono su `NotFound`.

---

# 32. Wildcard annidata

Possiamo anche avere una wildcard dentro una rotta padre.

Esempio:

```jsx
<Route path="dashboard" element={<DashboardLayout />}>
  <Route index element={<DashboardHome />} />
  <Route path="settings" element={<DashboardSettings />} />
  <Route path="*" element={<DashboardNotFound />} />
</Route>
```

Questa wildcard vale solo dentro `/dashboard`.

Esempio:

```txt
/dashboard/prova
/dashboard/errore
/dashboard/pagina-sbagliata
```

Mostrano `DashboardNotFound`.

Però:

```txt
/prova
```

non va su `DashboardNotFound`, ma sulla 404 globale.

---

# 33. Redirect con Navigate

A volte vogliamo mandare automaticamente l’utente da una rotta a un’altra.

Esempio:

```jsx
import { Navigate } from "react-router-dom";

<Route
  path="vecchia-dashboard"
  element={<Navigate to="/dashboard" replace />}
/>;
```

Se l’utente visita:

```txt
/vecchia-dashboard
```

viene spostato automaticamente su:

```txt
/dashboard
```

`replace` significa che la vecchia rotta viene sostituita nella cronologia.

Così, se l’utente preme “indietro”, non torna continuamente alla rotta che lo redireziona.

---

# 34. Quando usare Navigate

`Navigate` è utile per:

- vecchie URL
- redirect dopo controlli
- protezione di rotte
- utenti non autenticati
- rotte rinominate

Esempio concettuale:

```jsx
<Route
  path="area-riservata"
  element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" replace />}
/>
```

Se l’utente è loggato, vede la dashboard.

Se non è loggato, viene mandato al login.

---

# 35. Struttura del progetto

Il progetto è organizzato così:

```txt
src/
  main.jsx
  App.jsx
  style.css

  components/
    Layout.jsx

  pages/
    Home.jsx
    NavigationLesson.jsx
    Courses.jsx
    CourseDetail.jsx
    Products.jsx
    DashboardLayout.jsx
    DashboardHome.jsx
    DashboardSettings.jsx
    DashboardNotFound.jsx
    NotFound.jsx
```

Separare le pagine in una cartella `pages` è una convenzione comune.

Separare i componenti condivisi in `components` aiuta a mantenere il progetto ordinato.

---

# 36. Flusso mentale per leggere App.jsx

Quando guardiamo `App.jsx`, possiamo leggerlo così:

```jsx
<Routes>
```

Qui iniziano le rotte.

```jsx
<Route path="/" element={<Layout />}>
```

Tutte le pagine principali stanno dentro `Layout`.

```jsx
<Route index element={<Home />} />
```

Se siamo su `/`, mostra `Home`.

```jsx
<Route path="corsi" element={<Courses />} />
```

Se siamo su `/corsi`, mostra `Courses`.

```jsx
<Route path="corsi/:courseId" element={<CourseDetail />} />
```

Se siamo su `/corsi/qualcosa`, mostra `CourseDetail`.

```jsx
<Route path="prodotti" element={<Products />} />
```

Se siamo su `/prodotti`, mostra `Products`.

```jsx
<Route path="dashboard" element={<DashboardLayout />}>
```

Se siamo su `/dashboard`, entra nel layout della dashboard.

```jsx
<Route path="*" element={<NotFound />} />
```

Se non ha trovato niente prima, mostra la 404.

---

# 37. Riassumendo

| Concetto          | Serve per                       | Esempio                                         |
| ----------------- | ------------------------------- | ----------------------------------------------- |
| `BrowserRouter`   | Abilitare il routing            | `<BrowserRouter><App /></BrowserRouter>`        |
| `Routes`          | Contenere le rotte              | `<Routes>...</Routes>`                          |
| `Route`           | Associare URL e componente      | `<Route path="/corsi" element={<Courses />} />` |
| `Link`            | Navigare senza refresh          | `<Link to="/corsi">Corsi</Link>`                |
| `NavLink`         | Link con stato attivo           | `isActive ? "active" : ""`                      |
| `useNavigate`     | Navigare da una funzione        | `navigate("/dashboard")`                        |
| `useParams`       | Leggere parametri dinamici      | `/corsi/:courseId`                              |
| `useSearchParams` | Leggere/modificare query string | `/prodotti?categoria=frontend`                  |
| `Outlet`          | Mostrare rotte figlie           | `<Outlet />`                                    |
| `Navigate`        | Fare redirect                   | `<Navigate to="/login" />`                      |
| `path="*"`        | Gestire rotte non trovate       | 404                                             |

---

# 38. Errori comuni (Perchè anche un Senior può sbagliare)

## Dimenticare BrowserRouter

Errore tipico:

```txt
useNavigate() may be used only in the context of a Router
```

Significa che stiamo usando React Router senza aver avvolto l’app in `BrowserRouter`.

---

## Usare a al posto di Link

Funziona, ma ricarica la pagina.

Meglio:

```jsx
<Link to="/corsi">Corsi</Link>
```

invece di:

```html
<a href="/corsi">Corsi</a>
```

---

## Dimenticare Outlet

Se definiamo rotte figlie ma il componente padre non ha `Outlet`, le figlie non vengono visualizzate.

Esempio sbagliato:

```jsx
function Layout() {
  return (
    <div>
      <h1>Layout</h1>
    </div>
  );
}
```

Esempio corretto:

```jsx
function Layout() {
  return (
    <div>
      <h1>Layout</h1>
      <Outlet />
    </div>
  );
}
```

---

## Scrivere male le rotte figlie

Dentro una rotta padre, le figlie spesso hanno path relativi.

Esempio corretto:

```jsx
<Route path="dashboard" element={<DashboardLayout />}>
  <Route path="settings" element={<DashboardSettings />} />
</Route>
```

Non serve scrivere:

```jsx
<Route path="/dashboard/settings" element={<DashboardSettings />} />
```

---

## Confondere parametri e query string

Parametro:

```txt
/corsi/react
```

Query string:

```txt
/prodotti?categoria=frontend
```

Il parametro identifica di solito una risorsa.

La query string descrive spesso filtri o opzioni.

---

# 39. Conclusioni

React Router DOM permette di trasformare un’app React in un’app navigabile.

Il concetto fondamentale è questo:

```txt
URL diverso => componente diverso
```

Ma il browser non ricarica davvero tutta la pagina. React intercetta la navigazione, legge l’URL e renderizza il componente corretto.

Le rotte semplici servono per le pagine principali.

Le rotte parametriche servono per pagine dinamiche, come dettagli di corsi, prodotti, utenti o articoli.

Le query string servono per filtri, ricerca, paginazione e ordinamenti.

Le rotte annidate servono quando più pagine condividono un layout comune.

Le wildcard servono per gestire URL inesistenti e mostrare pagine 404.
