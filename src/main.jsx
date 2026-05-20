import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./style.css";

/*
  main.jsx

  Qui agganciamo React al DOM e avvolgiamo tutta l'app dentro BrowserRouter.

  BrowserRouter permette a React Router DOM di leggere e modificare l'URL del browser.
  In pratica: quando clicchiamo su un Link, la pagina NON viene ricaricata davvero.
  Cambia l'URL e React decide quale componente mostrare.
*/

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
