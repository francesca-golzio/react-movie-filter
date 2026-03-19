import { useEffect, useState } from 'react'
import { movies } from './assets/movies.js'

function App() {
  const [selectedFilter, setSelectedFilter] = useState('Scegli un genere');
  const [filteredMovies, setFilteredMovies] = useState(movies);

  function handleFilter(e) {
    e.preventDefault
    setSelectedFilter(() => e.target.value); /* qui non mi convince, forse sbagliato */
    setFilteredMovies(movies.filter((movie) => movie.genre === e.target.value));
  }



  return (
    <>

      <header>
        <h1>Nodeflix {/* {selectedFilter} */}</h1> {/* {selectedFilter} solo per debug, oppure formatta ma sposta fuori da h1 */}
      </header>

      <main>
        <div className="container">

          {/* Filtra per genere */}
          <div>
            <label htmlFor="genres">Filtra per genere </label>
            <select name="genres" id="genres" onChange={handleFilter} value={selectedFilter}>
              {/* <option value="">Scegli un genere</option> */}
              <option defaultValue="Scegli un genere">Scegli un genere</option>
              <option value="Fantascienza">Fantascienza</option>
              <option value="Thriller">Thriller</option>
              <option value="Romantico">Romantico</option>
              <option value="Azione">Azione</option>
            </select>
          </div>

          {/* Ciclo array per stampare film in pagina */}
          {filteredMovies.map((movie, i) => {
            const { title, genre } = movie;
            return (
              <div className="card" key={i}>
                <h3>{title}</h3>
                <small>{genre}</small>
              </div>
            )
          })}


        </div>
      </main>
    </>
  )
}

export default App
