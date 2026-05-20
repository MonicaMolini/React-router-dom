import { Link, useParams } from "react-router-dom";

/*
   Qui leggiamo il parametro dinamico dell'URL con useParams().

  Se la rotta è:

  /corsi/:courseId

  e l'utente visita:

  /corsi/react

  allora useParams() restituisce un oggetto simile a:

  {
    courseId: "react"
  }

  Attenzione:
  i parametri presi dall'URL sono sempre stringhe.
*/

const courseDetails = {
  "html-css": {
    title: "HTML e CSS",
    description:
      "Markup, semantica, selettori, box model, layout, flexbox e grid.",
  },
  javascript: {
    title: "JavaScript",
    description:
      "Variabili, funzioni, array, oggetti, DOM, eventi, fetch e logica applicativa.",
  },
  react: {
    title: "React",
    description:
      "Componenti, props, state, eventi, rendering condizionale, router e gestione dati.",
  },
  "node-express": {
    title: "Node ed Express",
    description:
      "Server, API REST, middleware, rotte backend, controller e collegamento al database.",
  },
};

function CourseDetail() {
  const { courseId } = useParams();

  const course = courseDetails[courseId];

  if (!course) {
    return (
      <section className="card">
        <h2>Corso non trovato</h2>

        <p>
          Il parametro ricevuto dall'URL è: <strong>{courseId}</strong>
        </p>

        <p>
          La rotta esiste, ma non abbiamo trovato un corso con questo id nei
          dati.
        </p>

        <Link className="button" to="/corsi">
          Torna ai corsi
        </Link>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>{course.title}</h2>

      <p>{course.description}</p>

      <h3>Parametro letto dall'URL</h3>

      <pre>
        {`const { courseId } = useParams();
// courseId = "${courseId}"`}
      </pre>

      <p>
        In questo caso React Router ha preso la parte dinamica dell'URL e l'ha
        resa disponibile dentro al componente.
      </p>

      <Link className="button" to="/corsi">
        Torna ai corsi
      </Link>
    </section>
  );
}

export default CourseDetail;
