import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const FALLBACK_POSTER = 'https://placehold.co/500x750/111827/38bdf8?text=No+Poster';

const MovieDetails = ({ movies }) => {
  const navigate = useNavigate();
  const { movieId } = useParams();
  const movie = movies.find((item) => String(item.id) === movieId);

  const handleNavigateHome = () => navigate('/');

  if (!movie) {
    return (
      <section className="movie-detail">
        <button type="button" className="movie-detail__back" onClick={handleNavigateHome}>
          ← Back to home
        </button>
        <div className="movie-detail__missing" role="alert">
          <p>We could not find that movie. Try again from the library.</p>
        </div>
      </section>
    );
  }

  const { title, description, posterUrl, rate, trailer } = movie;
  const safeDescription = description?.trim() || 'Description coming soon.';
  const safePoster = posterUrl || FALLBACK_POSTER;

  return (
    <section className="movie-detail">
      <button type="button" className="movie-detail__back" onClick={handleNavigateHome}>
        ← Back to home
      </button>
      <div className="movie-detail__layout">
        <div className="movie-detail__poster">
          <img src={safePoster} alt={`${title} poster`} loading="lazy" />
        </div>
        <div className="movie-detail__body">
          <p className="movie-detail__eyebrow">Featured movie</p>
          <h1>{title}</h1>
          <p className="movie-detail__rating">Rated {rate} / 5</p>
          <p className="movie-detail__description">{safeDescription}</p>
        </div>
      </div>
      {trailer ? (
        <div className="movie-detail__trailer" aria-label={`${title} trailer`}>
          <iframe
            src={trailer}
            title={`${title} trailer`}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <p className="movie-detail__trailer--empty">Trailer unavailable for this title.</p>
      )}
    </section>
  );
};

export default MovieDetails;
