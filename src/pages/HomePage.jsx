import { useState, useCallback, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import HeroSection from "../components/home/HeroSection";
import MovieOfTheDay from "../components/home/MovieOfTheDay";
import StatCard from "../components/home/StatCard";
import TestimonialCard from "../components/home/TestimonialCard";
import Container from "../components/common/Container";
import SectionHeader from "../components/common/SectionHeader";
import Modal from "../components/common/Modal";
import Badge from "../components/common/Badge";
import RatingStars from "../components/common/RatingStars";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import ProductList from "../components/product/ProductList";
import { useProducts } from "../context/ProductsContext";
import usePageTitle from "../hooks/usePageTitle";
import { getTopRated } from "../utils/products";
import { stats, genreColors } from "../data/movies";
import { reviews } from "../data/reviews";

function HomePage() {
  const { products, loading, error, refetch } = useProducts();
  const navigate = useNavigate();
  // Быстрый просмотр «Фильма дня» в окне
  const [isModalOpen, setIsModalOpen] = useState(false);
  usePageTitle("MovieHub — Home");

  const closeModal = useCallback(() => setIsModalOpen(false), []);
  const trending = useMemo(() => getTopRated(products, 3), [products]);
  const movieOfTheDay = trending[0];

  return (
    <>
      <HeroSection
        heading="Discover Your Next Favorite Movie"
        subheading="Тысячи фильмов в одном месте: от научной фантастики до ужасов."
        buttonText="Explore Movies"
        onButtonClick={() => navigate("/products")}
      />

      <Container maxWidth="1200px">
        {movieOfTheDay && <MovieOfTheDay movie={movieOfTheDay} onDetails={() => setIsModalOpen(true)} />}

        <section>
          <SectionHeader title="Trending Now" subtitle="Три фильма с самым высоким рейтингом" align="left" />
          {loading && <Loader label="Загрузка фильмов..." />}
          {error && <ErrorMessage message={error} onRetry={refetch} />}
          {!loading && !error && (
            <>
              <ProductList products={trending} />
              <div className="center-row">
                <Link to="/products" className="btn btn-outline">Все фильмы</Link>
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
              <Link to={`/products/${movieOfTheDay.id}`} className="btn btn-outline">Страница фильма</Link>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
export default HomePage;
