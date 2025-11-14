import React from 'react';
import { useNavigate } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();
  const { id, title, description = '', posterUrl, rate } = movie;
  const trimmedDescription = description.trim();
  const shortDescription = trimmedDescription.length > 140
    ? `${trimmedDescription.slice(0, 137)}...`
    : trimmedDescription || 'Description coming soon.';
  // Provide a neutral placeholder to keep cards consistent when no poster is supplied.
  const imageSrc = posterUrl || 'https://placehold.co/400x600/111827/38bdf8?text=No+Poster';

  const navigateToDetails = () => navigate(`/movies/${id}`);
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      navigateToDetails();
    }
  };

  return (
    <article
      className="movie-card"
      role="button"
      tabIndex={0}
      onClick={navigateToDetails}
      onKeyDown={handleKeyDown}
      aria-label={`Open details for ${title}`}
    >
      <div className="movie-card__media">
        <img src={imageSrc} alt={`${title} poster`} loading="lazy" />
      </div>
      <div className="movie-card__content">
        <div className="movie-card__title-row">
          <h2>{title}</h2>
          <p className="movie-card__rating" aria-label={`Rated ${rate} out of 5`}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.5l2.9 5.88 6.48.94-4.69 4.58 1.1 6.45L12 17.77l-5.79 3.05 1.1-6.45-4.69-4.58 6.48-.94z" />
            </svg>
            {rate} / 5
          </p>
        </div>
        <p className="movie-card__description">{shortDescription}</p>
      </div>
      <div className="movie-card__cta">View description & trailer →</div>
    </article>
  );
};

export default MovieCard;