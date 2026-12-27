import { Link, useNavigate } from "react-router-dom";
import Container from "../components/common/Container";
import SectionHeader from "../components/common/SectionHeader";
import EmptyState from "../components/common/EmptyState";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import usePageTitle from "../hooks/usePageTitle";
import { addOrder } from "../services/orders";

function CartPage() {
  const { items, totalItems, totalPrice, setQuantity, removeFromCart, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  usePageTitle("MovieHub — Cart");

  // Заказ оформляет только вошедший пользователь. Гость идёт на /login и после входа возвращается в корзину.
  // Переход выполняется после того, как заказ сохранён и корзина очищена.
  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: "/cart" } });
      return;
    }
    addOrder(user.email, { items, total: totalPrice });
    clearCart();
    showToast("Заказ оформлен");
    navigate("/profile/orders");
  };

  return (
    <Container maxWidth="1000px">
      <section>
        <SectionHeader title="Корзина" subtitle="Билеты на выбранные фильмы" align="left" />
        {items.length === 0 ? (
          <EmptyState message="Корзина пуста. Добавьте фильмы из каталога.">
            <Link to="/products" className="btn btn-primary">Открыть каталог</Link>
          </EmptyState>
        ) : (
          <div className="cart">
            <ul className="cart-list">
              {items.map((item) => (
                <CartItem key={item.id} item={item} onQuantityChange={setQuantity} onRemove={removeFromCart} />
              ))}
            </ul>
            <CartSummary totalItems={totalItems} totalPrice={totalPrice} onCheckout={handleCheckout} onClear={clearCart} />
          </div>
        )}
      </section>
    </Container>
  );
}
export default CartPage;
