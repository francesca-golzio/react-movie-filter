import { useEffect, useState } from 'react'
import { movies } from './assets/movies.js'

function App() {
          const [movie] = movies;
          const { title, genre } = movie;


  return (
    <>
      <header>
        <h1>Nodeflix</h1>
      </header>

      <main>
        <div className="container">

        <div>
          <label htmlFor="genres">Filtra per genere  </label>
          <select name="genres" id="genres">
            <option value="">Scegli un genere</option>
            <option value="ciao">ciao</option>
            <option value="ciao">ciao</option>
            <option value="ciao">ciao</option>
          </select>
        </div>


          {movies.map((movie) => {
            const { title, genre } = movie;
            return (
              <div className="card" key={title}>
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
