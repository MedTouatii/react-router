
import React, { useMemo, useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import MovieList from './components/MovieList';
import MovieDetails from './components/MovieDetails';
import { moviesData } from './moviesData';

function App() {
  // Core collections and UI state that drive the app experience.
  const [movies, setMovies] = useState(moviesData);
  const [searchTerm, setSearchTerm] = useState('');
  const [minimumRating, setMinimumRating] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newMovie, setNewMovie] = useState({
    title: '',
    rate: 3,
    description: '',
    posterUrl: '',
    trailer: '',
  });

  // Derive the visible movies based on the active search term and rating threshold.
  const filteredMovies = useMemo(() => {
    const normalizedTerm = searchTerm.trim().toLowerCase();

    return movies.filter((movie) => {
      const matchesTitle = movie.title.toLowerCase().includes(normalizedTerm);
      const matchesRating = movie.rate >= minimumRating;
      return matchesTitle && matchesRating;
    });
  }, [minimumRating, movies, searchTerm]);

  // Generic change handler so each input can wire its updates declaratively.
  const handleFieldChange = (field) => (event) => {
    const value = field === 'rate' ? Number(event.target.value) : event.target.value;
    setNewMovie((previousMovie) => ({
      ...previousMovie,
      [field]: value,
    }));
  };

  const resetNewMovieForm = () => {
    setNewMovie({
      title: '',
      rate: 3,
      description: '',
      posterUrl: '',
      trailer: '',
    });
  };

  // Persist the new movie locally and fold the form back up when the submission succeeds.
  const handleAddMovie = (event) => {
    event.preventDefault();

    if (!newMovie.title.trim()) {
      return;
    }

    const movieToAdd = {
      ...newMovie,
      id: Date.now(),
      title: newMovie.title.trim(),
      description: newMovie.description.trim(),
      posterUrl: newMovie.posterUrl.trim(),
      trailer: newMovie.trailer.trim(),
    };

    setMovies((previousMovies) => [movieToAdd, ...previousMovies]);
    resetNewMovieForm();
    setIsFormOpen(false);
  };

  const homePage = (
    <>
      <header className="app-header">
        <h1>APP Movie Library</h1>
        <p className="app-subtitle">
          Browse the collection, search by title, or focus on well-rated favorites.
        </p>
        <div className="filters" role="search">
          <label className="filter">
            <span className="filter-label">Search</span>
            <input
              type="search"
              placeholder="Find a movie..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </label>
          <label className="filter">
            <span className="filter-label">Minimum rating</span>
            <select
              value={minimumRating}
              onChange={(event) => setMinimumRating(Number(event.target.value))}
            >
              <option value={0}>All ratings</option>
              <option value={1}>1+</option>
              <option value={2}>2+</option>
              <option value={3}>3+</option>
              <option value={4}>4+</option>
              <option value={5}>Only 5 stars</option>
            </select>
          </label>
        </div>
        <div className="actions">
          <button
            type="button"
            className="add-movie__toggle"
            onClick={() => setIsFormOpen((isOpen) => !isOpen)}
          >
            {isFormOpen ? 'Cancel' : 'Add movie'}
          </button>
        </div>
      </header>
      <main className="app-content">
        {isFormOpen && (
          // Inline form keeps things simple while the app stays small.
          <section className="add-movie" aria-label="Add a new movie">
            <form className="add-movie__form" onSubmit={handleAddMovie}>
              <div className="form-field">
                <label htmlFor="title">Title</label>
                <input
                  id="title"
                  type="text"
                  value={newMovie.title}
                  onChange={handleFieldChange('title')}
                  placeholder="Movie title"
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="rate">Rating</label>
                <select
                  id="rate"
                  value={newMovie.rate}
                  onChange={handleFieldChange('rate')}
                >
                  <option value={1}>1</option>
                  <option value={2}>2</option>
                  <option value={3}>3</option>
                  <option value={4}>4</option>
                  <option value={5}>5</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  value={newMovie.description}
                  onChange={handleFieldChange('description')}
                  placeholder="Brief synopsis"
                  rows={3}
                />
              </div>
              <div className="form-field">
                <label htmlFor="poster">Poster URL</label>
                <input
                  id="poster"
                  type="url"
                  value={newMovie.posterUrl}
                  onChange={handleFieldChange('posterUrl')}
                  placeholder="https://"
                />
              </div>
              <div className="form-field">
                <label htmlFor="trailer">Trailer URL</label>
                <input
                  id="trailer"
                  type="url"
                  value={newMovie.trailer}
                  onChange={handleFieldChange('trailer')}
                  placeholder="https://"
                />
              </div>
              <div className="form-actions">
                <button
                  type="submit"
                  className="add-movie__submit"
                  disabled={!newMovie.title.trim()}
                >
                  Save movie
                </button>
              </div>
            </form>
          </section>
        )}
        <MovieList movies={filteredMovies} />
      </main>
    </>
  );

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={homePage} />
        <Route path="/movies/:movieId" element={<MovieDetails movies={movies} />} />
      </Routes>
    </div>
  );
}

export default App;
