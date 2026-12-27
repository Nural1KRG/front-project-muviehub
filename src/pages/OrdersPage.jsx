import { useMemo } from "react";
import { Link } from "react-router-dom";
import Card from "../components/common/Card";
import EmptyState from "../components/common/EmptyState";
import { useAuth } from "../context/AuthContext";
import { getOrders } from "../services/orders";
import { formatDate, formatTotal } from "../utils/format";

// Вложенный маршрут /profile/orders: заказы текущего пользователя
function OrdersPage() {
  const { user } = useAuth();
  const orders = useMemo(() => getOrders(user.email), [user.email]);

  if (orders.length === 0) {
    return (
      <EmptyState title="Заказов пока нет" message="Оформите заказ в корзине, и он появится здесь.">
        <Link to="/products" className="btn btn-primary">Открыть каталог</Link>
      </EmptyState>
    );
  }
  return (
    <div className="orders">
      {orders.map((order) => (
        <Card key={order.id} title={`Заказ от ${formatDate(order.date)}`}>
          <ul className="plist">
            {order.items.map((item) => (
              <li key={item.id}>{item.title} × {item.quantity}</li>
            ))}
          </ul>
          <p>Сумма: <strong>{formatTotal(order.total)}</strong></p>
        </Card>
      ))}
    </div>
  );
}
export default OrdersPage;
