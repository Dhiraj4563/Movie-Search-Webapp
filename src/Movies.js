import React from 'react';
import { NavLink } from "react-router-dom";
import { useGlobalContext } from "./context";

const Movies = () => {
  const { movie } = useGlobalContext();

  return (
    <section className="movie-page">
      <div container className="grid grid-4-col">
        {movie.map((curMovie) => {
          // Destructure the movie details
          const { imdbID, Title, Poster } = curMovie;
          const movieName=Title.substring(0,15);
          // Ensure the return statement is on the same line as the component
          return (
            <NavLink to={`movie/${imdbID}`} key={imdbID}>
              <div className="card">
                <div className="card-info">
                  <h2>{movieName.length>= 15?`${movieName}...`:movieName}</h2>
                  <img src={Poster} alt={Title} />
                </div>
              </div>
            </NavLink>
          );
        })}
      </div>
    </section>
  );
};

export default Movies;
