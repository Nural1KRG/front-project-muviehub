import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import SectionHeader from "../components/common/SectionHeader";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import ProductList from "../components/product/ProductList";
import { useFavorites } from "../context/FavoritesContext";
import usePageTitle from "../hooks/usePageTitle";

function FavoritesPage() {
  const { favorites, totalCount, clearFavorites } = useFavorites();
  usePageTitle("MovieHub — Favorites");

  return (
    <Container maxWidth="1200px">
      <section>
        <SectionHeader title="Избранное" subtitle={`Фильмов в избранном: ${totalCount}`} align="left" />
        {totalCount === 0 ? (
          <EmptyState message="Пока пусто. Нажмите ♡ на карточке фильма, чтобы добавить его сюда.">
            <Link to="/products" className="btn btn-primary">Открыть каталог</Link>
          </EmptyState>
        ) : (
          <>
            <ProductList products={favorites} />
            <div className="center-row">
              <Button variant="outline" onClick={clearFavorites}>Очистить избранное</Button>
            </div>
          </>
        )}
      </section>
    </Container>
  );
}
export default FavoritesPage;
