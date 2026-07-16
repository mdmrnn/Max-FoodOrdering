import { useContext, useState } from "react";

import { updateOrders } from "../http";
import CartContext from "../store/CartContext";
import { currencyFormatter } from "../util/formatting";
import Input from "./Input";

export default function Checkout({
  cartTotal,
  setModal,
  setErrorSubmitOrder,
  error,
}) {
  const [isSending, setIsSending] = useState(false);
  const { cart } = useContext(CartContext);

  async function submitOrder(event) {
    event.preventDefault();

    const fd = new FormData(event.target);
    const customer = Object.fromEntries(fd.entries());

    const orderData = {
      items: cart.map((cartItem) => ({
        id: cartItem.id,
        quantity: cartItem.quantity,
      })),
      customer,
    };

    setIsSending(true);

    try {
      await updateOrders(orderData);
      setErrorSubmitOrder(null);
    } catch (err) {
      setErrorSubmitOrder({
        message: err.message || "Error Submit Orders",
      });
    } finally {
      setIsSending(false);
      setModal("message");
    }
  }

  return (
    <form onSubmit={submitOrder}>
      <h2>Checkout</h2>
      <p>Totla Amount: ${currencyFormatter.format(cartTotal)}</p>
      <Input
        label="Full Name"
        // setCustomer={setCustomer}
        customerProperty="name"
        type="text"
      />
      <Input
        label="E-mail Address"
        // setCustomer={setCustomer}
        customerProperty="email"
        type="email"
      />
      <Input
        label="Street"
        // setCustomer={setCustomer}
        customerProperty="street"
        type="text"
      />
      <div className="control-row">
        <Input
          label="Postal Code"
          // setCustomer={setCustomer}
          customerProperty="postal-code"
          type="text"
        />
        <Input
          label="City"
          // setCustomer={setCustomer}
          customerProperty="city"
          type="text"
        />
      </div>
      {isSending && <span>Sending Order ...</span>}
      {!isSending && !error && (
        <p className="modal-actions">
          <button
            type="button"
            className="text-button"
            onClick={() => setModal("")}
          >
            Close
          </button>
          <button className="button">Submit Order</button>
        </p>
      )}
    </form>
  );
}
