import { Link } from "react-router-dom";
import Button from "../common/Button";
import QuantitySelector from "../common/QuantitySelector";
import { MAX_QUANTITY } from "../../context/CartContext";
import { formatPrice, formatTotal } from "../../utils/format";

// Одна позиция корзины: постер, название, количество билетов, сумма по позиции и удаление
function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <li className="cart-item">
      <Link to={`/products/${item.id}`}><img src={item.imageUrl} alt={item.title} /></Link>
      <div className="cart-item-info">
        <Link to={`/products/${item.id}`}><strong>{item.title}</strong></Link>
        <small>{item.genre} · {item.year} · {formatPrice(item.price)} за билет</small>
      </div>
      <QuantitySelector value={item.quantity} max={MAX_QUANTITY} onChange={(quantity) => onQuantityChange(item.id, quantity)} />
      <span className="cart-item-total">{formatTotal(item.price * item.quantity)}</span>
      <Button variant="outline" onClick={() => onRemove(item.id)} aria-label={`Удалить ${item.title}`}>Удалить</Button>
    </li>
  );
}
export default CartItem;
