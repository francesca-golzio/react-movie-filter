import { useEffect, useState } from 'react'
import { movies } from './assets/movies.js'

function App() {


  return (
    <>
      <header>
        <h1>Nodeflix</h1>
      </header>

      <main>

        <div className="container">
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
