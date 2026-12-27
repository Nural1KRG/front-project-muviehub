import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import Container from "../components/common/Container";
import Badge from "../components/common/Badge";
import Button from "../components/common/Button";
import RatingStars from "../components/common/RatingStars";
import Loader from "../components/common/Loader";
import ErrorMessage from "../components/common/ErrorMessage";
import EmptyState from "../components/common/EmptyState";
import Tabs from "../components/common/Tabs";
import { useProducts } from "../context/ProductsContext";
import { useFavorites } from "../context/FavoritesContext";
import { useCart } from "../context/CartContext";
import usePageTitle from "../hooks/usePageTitle";
import { genreColors } from "../data/movies";
import { reviews } from "../data/reviews";
import { formatPrice } from "../utils/format";

function ProductDetailsPage() {
  const { id } = useParams(); // значение из URL /products/:id всегда строка
  const { loading, error, refetch, getProductById } = useProducts();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();

  const product = getProductById(id);
  usePageTitle(product ? `MovieHub — ${product.title}` : "MovieHub");

  // Назад: на предыдущую страницу. Если страницу открыли по прямой ссылке, истории нет — идём в каталог.
  const handleBack = () => navigate(location.key === "default" ? "/products" : -1);

  if (loading) return <Loader label="Загрузка фильма..." />;
  if (error) {
    return (
      <Container maxWidth="700px">
        <ErrorMessage message={error} onRetry={refetch} />
      </Container>
    );
  }
  if (!product) {
    return (
      <Container maxWidth="700px">
        <EmptyState title="Фильм не найден" message={`Фильма с номером «${id}» нет в каталоге.`}>
          <Link to="/products" className="btn btn-primary">В каталог</Link>
        </EmptyState>
      </Container>
    );
  }

  const favorite = isFavorite(product.id);
  return (
    <Container maxWidth="1000px">
      <article className="details">
        <img src={product.imageUrl} alt={product.title} />
        <div className="details-info">
          <Badge label={product.genre} colorScheme={genreColors[product.genre] || "green"} />
          <h1>{product.title} <span className="year">{product.year}</span></h1>
          <RatingStars score={product.rating} reviewsCount={product.reviewsCount} />
          <p className="price">{product.price === 0 ? "Бесплатно" : `Билет: ${formatPrice(product.price)}`}</p>
          <div className="details-actions">
            <Button onClick={() => addToCart(product)}>В корзину</Button>
            <Button variant={favorite ? "secondary" : "outline"} onClick={() => toggleFavorite(product)}>
              {favorite ? "♥ Убрать из избранного" : "♡ В избранное"}
            </Button>
            <Button variant="outline" onClick={handleBack}>← Назад</Button>
          </div>

          <Tabs defaultTab="description">
            <Tabs.List>
              <Tabs.Tab id="description">Описание</Tabs.Tab>
              <Tabs.Tab id="details">Детали</Tabs.Tab>
              <Tabs.Tab id="reviews">Отзывы</Tabs.Tab>
            </Tabs.List>
            <Tabs.Panel id="description"><p>{product.description}</p></Tabs.Panel>
            <Tabs.Panel id="details">
              <dl className="details-list">
                <dt>Жанр</dt><dd>{product.genre}</dd>
                <dt>Год</dt><dd>{product.year}</dd>
                <dt>Рейтинг</dt><dd>{product.rating}</dd>
                <dt>Оценок</dt><dd>{product.reviewsCount}</dd>
              </dl>
            </Tabs.Panel>
            <Tabs.Panel id="reviews">
              <ul className="plist">
                {reviews.map((r) => (
                  <li key={r.id}><strong>{r.authorName}:</strong> {r.text}</li>
                ))}
              </ul>
            </Tabs.Panel>
          </Tabs>
        </div>
      </article>
    </Container>
  );
}
export default ProductDetailsPage;
