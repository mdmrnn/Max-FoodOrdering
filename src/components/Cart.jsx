import { useContext } from "react";
import CartContext from "../store/CartContext";
import { currencyFormatter } from "../util/formatting";
import CartItem from "./CartItem";

export default function Cart({ meals, setModal, cartTotal }) {
  const { cart } = useContext(CartContext);
  return (
    <div className="cart">
      <h2>Your Cart</h2>
      <ul>
        {cart.map((cartItem) => {
          return (
            <CartItem cartItem={cartItem} key={cartItem.id} meals={meals} />
          );
        })}
      </ul>
      {cart.length > 0 && (
        <p className="cart-total">${currencyFormatter.format(cartTotal)}</p>
      )}
      <p className="modal-actions">
        <button className="text-button" onClick={() => setModal("")}>
          Close
        </button>
        {cart.length > 0 && (
          <button className="button" onClick={() => setModal("checkout")}>
            Go to Checkout
          </button>
        )}
      </p>
    </div>
  );
}
