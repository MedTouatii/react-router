import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies }) => {
  // Quick friendly message when the active filters hide every movie.
  if (!movies.length) {
    return (
      <p className="empty-state">No movies match your filters just yet.</p>
    );
  }

  return (
    <section className="movies-grid" aria-live="polite">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </section>
  );
};

export default MovieList;