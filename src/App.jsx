import { useEffect, useState } from 'react'
import { movies } from './assets/movies.js'

function App() {
  const [movie] = movies;
  const { title, genre } = movie;
  const [selectedFilter, setSelectedFilter] = useState('');
  const [filteredMovies, setFilteredMovies] = useState('');

  function handleFilter(e) {
    setSelectedFilter(e.target.value);
    console.log(selectedFilter);
    
  }
  function handleFilteredMovies(e) {
    setFilteredMovies(movies.filter(movie.genre.includes({ selectedFilter })));
  }

  return (
    <>
      <header>
        <h1>Nodeflix</h1>
      </header>

      <main>
        <div className="container">

          {/* Filtra per genere */}
          <div>
            <label htmlFor="genres">Filtra per genere </label>
            <select name="genres" id="genres" onChange={handleFilter}>
              <option value="">Scegli un genere</option>
              <option value="Fantascienza">Fantascienza</option>
              <option value="Thriller">Thriller</option>
              <option value="Romantico">Romantico</option>
              <option value="Azione">Azione</option>
            </select>
          </div>

          {/* Ciclo array per stampare film in pagina */}
          {/*           {movies.map((movie) => {
            const { title, genre } = movie;
            return (
              <div className="card" key={title}>
                <h3>{title}</h3>
                <small>{genre}</small>
              </div>
            )
          })} */}

          <div className="card" key={title}>
            <h3>{title}</h3>
            <small>{genre}</small>
          </div>

        </div>
      </main>
    </>
  )
}

export default App
