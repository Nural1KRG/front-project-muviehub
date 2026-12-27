import { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import MovieOfTheDay from "../components/MovieOfTheDay";
import Container from "../components/Container";
import SectionHeader from "../components/SectionHeader";
import MovieCard from "../components/MovieCard";
import StatCard from "../components/StatCard";
import TestimonialCard from "../components/TestimonialCard";
import Modal from "../components/Modal";
import RatingStars from "../components/RatingStars";
import Badge from "../components/Badge";
import { useMovies } from "../context/MoviesContext";
import { stats, genreColors } from "../data/movies";
import { reviews } from "../data/reviews";

function HomePage() {
  const { movies, loading } = useMovies();
  const navigate = useNavigate();
  // Быстрый просмотр «Фильма дня» в окне (Lab 3 · Modal)
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    document.title = "MovieHub — Home";
  }, []);

  const closeModal = useCallback(() => setIsModalOpen(false), []);
  const trending = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const movieOfTheDay = trending[0];

  return (
    <>
      <HeroSection
        heading="Discover Your Next Favorite Movie"
        subheading="Тысячи фильмов в одном месте: от научной фантастики до ужасов."
        buttonText="Explore Movies"
        onButtonClick={() => navigate("/movies")}
      />

      <Container maxWidth="1200px">
        {movieOfTheDay && <MovieOfTheDay movie={movieOfTheDay} onDetails={() => setIsModalOpen(true)} />}

        <section>
          <SectionHeader title="Trending Now" subtitle="Три фильма с самым высоким рейтингом" align="left" />
          {loading ? (
            <p className="status"><span className="spinner" aria-hidden="true" />Loading movies...</p>
          ) : (
            <>
              <div className="grid">
                {trending.map((movie) => <MovieCard key={movie.id} {...movie} />)}
              </div>
              <div className="center-row">
                <Link to="/movies" className="btn btn-outline">Все фильмы</Link>
              </div>
            </>
          )}
        </section>

        <section>
          <SectionHeader title="Movie Statistics" subtitle="MovieHub в цифрах" align="center" />
          <div className="stats">
            {stats.map((s) => (
              <StatCard key={s.id} title={s.title} value={s.value} change={s.change} isPositive={s.isPositive} />
            ))}
          </div>
        </section>

        <section>
          <SectionHeader title="Customer Reviews" subtitle="Что говорят зрители" align="center" />
          <div className="grid">
            {reviews.map((r) => (
              <TestimonialCard key={r.id} authorName={r.authorName} authorRole={r.authorRole} avatar={r.avatar} text={r.text} date={r.date} />
            ))}
          </div>
        </section>
      </Container>

      <Modal isOpen={isModalOpen} title={movieOfTheDay?.title} onClose={closeModal}>
        {movieOfTheDay && (
          <div className="modal-info">
            <img src={movieOfTheDay.imageUrl} alt={movieOfTheDay.title} />
            <div>
              <Badge label={movieOfTheDay.genre} colorScheme={genreColors[movieOfTheDay.genre] || "green"} />
              <p className="year">{movieOfTheDay.year}</p>
              <p>{movieOfTheDay.description}</p>
              <RatingStars score={movieOfTheDay.rating} reviewsCount={movieOfTheDay.reviewsCount} />
              <Link to={`/movie/${movieOfTheDay.id}`} className="btn btn-outline">Страница фильма</Link>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
export default HomePage;
