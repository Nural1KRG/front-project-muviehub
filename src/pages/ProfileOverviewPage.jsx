import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";
import { useCart } from "../context/CartContext";
import { getOrders } from "../services/orders";

// Вложенный маршрут по умолчанию (index) для /profile
function ProfileOverviewPage() {
  const { user } = useAuth();
  const { totalCount } = useFavorites();
  const { totalItems } = useCart();
  const ordersCount = useMemo(() => getOrders(user.email).length, [user.email]);

  return (
    <div className="prose">
      <p>Добро пожаловать, {user.name}!</p>
      <p>В избранном: {totalCount}. В корзине билетов: {totalItems}. Оформлено заказов: {ordersCount}.</p>
      <p><Link to="/products" className="btn btn-outline">Перейти в каталог</Link></p>
    </div>
  );
}
export default ProfileOverviewPage;
