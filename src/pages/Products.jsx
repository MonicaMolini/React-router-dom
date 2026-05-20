import { useSearchParams } from "react-router-dom";

/*
  Qui vediamo la query string.

  La query string è la parte dell'URL dopo il punto interrogativo.

  Esempio:
  /prodotti?categoria=frontend&prezzo=alto

  In questo caso:
  categoria = frontend
  prezzo = alto

  La query string è utile quando vogliamo gestire:
  - filtri
  - ordinamenti
  - paginazione
  - ricerca
  - tab attive

  A differenza delle rotte parametriche, la query string non identifica
  necessariamente una pagina diversa: spesso descrive lo "stato" della pagina.
*/

const products = [
  {
    id: 1,
    name: "Corso React",
    category: "frontend",
    price: "alto",
  },
  {
    id: 2,
    name: "Corso HTML/CSS",
    category: "frontend",
    price: "basso",
  },
  {
    id: 3,
    name: "Corso Node",
    category: "backend",
    price: "alto",
  },
  {
    id: 4,
    name: "Corso Express",
    category: "backend",
    price: "medio",
  },
];

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("categoria") || "tutte";
  const selectedPrice = searchParams.get("prezzo") || "tutti";

  const filteredProducts = products.filter((product) => {
    const matchCategory =
      selectedCategory === "tutte" || product.category === selectedCategory;

    const matchPrice =
      selectedPrice === "tutti" || product.price === selectedPrice;

    return matchCategory && matchPrice;
  });

  function updateFilter(key, value) {
    /*
      Creiamo una copia degli attuali parametri.
      Poi modifichiamo solo quello interessato.

      Questo evita di cancellare gli altri filtri quando ne aggiorniamo uno.
    */
    const newParams = new URLSearchParams(searchParams);

    if (value === "tutte" || value === "tutti") {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }

    setSearchParams(newParams);
  }

  function resetFilters() {
    setSearchParams({});
  }

  return (
    <section className="card">
      <h2>Query string</h2>

      <p>
        La query string permette di salvare filtri e impostazioni direttamente
        nell'URL. Così l'utente può copiare il link e ritrovare la stessa vista.
      </p>

      <pre>
        {`/prodotti?categoria=${selectedCategory}&prezzo=${selectedPrice}`}
      </pre>

      <div className="filters">
        <label>
          Categoria
          <select
            value={selectedCategory}
            onChange={(event) => updateFilter("categoria", event.target.value)}
          >
            <option value="tutte">Tutte</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
          </select>
        </label>

        <label>
          Prezzo
          <select
            value={selectedPrice}
            onChange={(event) => updateFilter("prezzo", event.target.value)}
          >
            <option value="tutti">Tutti</option>
            <option value="basso">Basso</option>
            <option value="medio">Medio</option>
            <option value="alto">Alto</option>
          </select>
        </label>

        <button className="button secondary" onClick={resetFilters}>
          Reset filtri
        </button>
      </div>

      <div className="grid">
        {filteredProducts.map((product) => (
          <article className="mini-card" key={product.id}>
            <h3>{product.name}</h3>
            <p>Categoria: {product.category}</p>
            <p>Prezzo: {product.price}</p>
          </article>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p>Nessun prodotto corrisponde ai filtri selezionati.</p>
      )}
    </section>
  );
}

export default Products;
