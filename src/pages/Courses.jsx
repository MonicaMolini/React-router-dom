import { Link } from "react-router-dom";

/*
   Questa pagina mostra una lista di corsi.

  Ogni corso punta a una rotta parametrica:

  /corsi/:courseId

  Esempio:
  /corsi/react
  /corsi/javascript
  /corsi/css

  La parte variabile dell'URL sarà letta nel componente CourseDetail.jsx.
*/

const courses = [
  {
    id: "html-css",
    title: "HTML e CSS",
    level: "Base",
  },
  {
    id: "javascript",
    title: "JavaScript",
    level: "Intermedio",
  },
  {
    id: "react",
    title: "React",
    level: "Intermedio",
  },
  {
    id: "node-express",
    title: "Node ed Express",
    level: "Avanzato",
  },
];

function Courses() {
  return (
    <section className="card">
      <h2>Rotte parametriche</h2>

      <p>
        Una rotta parametrica contiene una parte dinamica dell'URL. Si definisce
        usando i due punti.
      </p>

      <pre>{`<Route path="corsi/:courseId" element={<CourseDetail />} />`}</pre>

      <p>
        Cliccando su un corso, cambierà l'URL e il dettaglio leggerà il valore
        di <code>courseId</code>.
      </p>

      <div className="grid">
        {courses.map((course) => (
          <article className="mini-card" key={course.id}>
            <h3>{course.title}</h3>
            <p>Livello: {course.level}</p>

            <Link className="button" to={`/corsi/${course.id}`}>
              Apri dettaglio
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Courses;
