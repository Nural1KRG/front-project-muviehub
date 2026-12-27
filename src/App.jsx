import { useState } from "react";
import Logo from "./components/Logo";
import Navigation from "./components/Navigation";
import UserProfile from "./components/UserProfile";
import Button from "./components/Button";
import HeroSection from "./components/HeroSection";
import Container from "./components/Container";
import SectionHeader from "./components/SectionHeader";
import CategoryFilter from "./components/CategoryFilter";
import MovieCard from "./components/MovieCard";
import StatCard from "./components/StatCard";
import TestimonialCard from "./components/TestimonialCard";
import Modal from "./components/Modal";
import RatingStars from "./components/RatingStars";
import Badge from "./components/Badge";
import Footer from "./components/Footer";
import { movies, categories, navItems, stats, socialLinks } from "./data/movies";
import { user } from "./data/users";
import { reviews } from "./data/reviews";

function App() {
  // State: что меняется во время работы (в отличие от Props, которые приходят снаружи)
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedMovie, setSelectedMovie] = useState(null);

  const visibleMovies = activeCategory === "All" ? movies : movies.filter((m) => m.genre === activeCategory);
  const trending = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 3);

  const renderCard = (m) => <MovieCard key={m.id} {...m} onDetails={() => setSelectedMovie(m)} />;

  return (
    <>
      <header className="header">
        <Logo src="/logo.svg" altText="MovieHub" width={150} height={40} />
        <Navigation navItems={navItems} />
        <div className="header-right">
          <Button text="Войти" variant="secondary" onClick={() => alert("Вход пока не реализован")} />
          <UserProfile user={user} />
        </div>
      </header>

      <HeroSection
        heading="Discover Your Next Favorite Movie"
        subheading="Тысячи фильмов в одном месте: от научной фантастики до ужасов."
        buttonText="Explore Movies"
        onButtonClick={() => document.getElementById("movies").scrollIntoView({ behavior: "smooth" })}
      />

      <Container maxWidth="1200px">
        <section id="movies">
          <SectionHeader title="Popular Movies" subtitle="Выберите жанр и найдите, что посмотреть сегодня" align="left" />
          <CategoryFilter categories={categories} activeCategory={activeCategory} onSelect={setActiveCategory} />
          <div className="grid">{visibleMovies.map(renderCard)}</div>
        </section>

        <section>
          <SectionHeader title="Trending Now" subtitle="Три фильма с самым высоким рейтингом" align="left" />
          <div className="grid">{trending.map(renderCard)}</div>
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

      <Modal isOpen={selectedMovie !== null} title={selectedMovie?.title} onClose={() => setSelectedMovie(null)}>
        {selectedMovie && (
          <div className="modal-info">
            <img src={selectedMovie.imageUrl} alt={selectedMovie.title} />
            <div>
              <Badge label={selectedMovie.genre} colorScheme="red" />
              <p className="year">{selectedMovie.year}</p>
              <p>{selectedMovie.description}</p>
              <RatingStars score={selectedMovie.rating} reviewsCount={selectedMovie.reviewsCount} />
            </div>
          </div>
        )}
      </Modal>

      <Footer copyrightText="© 2026 MovieHub. Учебный проект." socialLinks={socialLinks} />
    </>
  );
}
export default App;
