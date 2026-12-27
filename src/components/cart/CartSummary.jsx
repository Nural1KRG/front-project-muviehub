import Card from "../common/Card";
import Button from "../common/Button";
import { formatTotal } from "../../utils/format";

// Итоги корзины: количество билетов, общая сумма, оформление заказа и очистка
function CartSummary({ totalItems, totalPrice, onCheckout, onClear }) {
  return (
    <Card title="Итого" className="cart-summary">
      <p>Билетов: <strong>{totalItems}</strong></p>
      <p className="cart-total">Сумма: <strong>{formatTotal(totalPrice)}</strong></p>
      <div className="form-actions">
        <Button onClick={onCheckout}>Оформить заказ</Button>
        <Button variant="outline" onClick={onClear}>Очистить корзину</Button>
      </div>
    </Card>
  );
}
export default CartSummary;
