import { useContext } from "react";
import CartContext from "../store/CartContext";
import { currencyFormatter } from "../util/formatting";

export default function CartItem({ cartItem, meals }) {
  const { addToCart, removeFromCart } = useContext(CartContext);
  const mealItem = meals.find((meal) => meal.id === cartItem.id);
  return (
    <li className="cart-item">
      <p>
        {mealItem.name}-{cartItem.quantity}x$
        {currencyFormatter.format(mealItem.price)}
      </p>
      <div className="cart-item-actions">
        <button onClick={() => removeFromCart(mealItem.id)}>-</button>
        <span>{cartItem.quantity}</span>
        <button onClick={() => addToCart(mealItem)}>+</button>
      </div>
    </li>
  );
}
