import ProductCard from "./ProductCard";
import { useFavorites } from "../../context/FavoritesContext";
import { useCart } from "../../context/CartContext";

// Сетка карточек. Список фильмов приходит через props, а избранное и корзину список берёт из контекстов
// и раздаёт карточкам готовые значения и стабильные функции.
function ProductList({ products }) {
  const { favoriteIds, toggleFavorite } = useFavorites();
  const { addToCart } = useCart();

  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteIds.has(product.id)}
          onToggleFavorite={toggleFavorite}
          onAddToCart={addToCart}
        />
      ))}
    </div>
  );
}
export default ProductList;
