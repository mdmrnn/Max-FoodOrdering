import { useContext } from "react";
import Error from "./Error";
import CartContext from "../store/CartContext";
export default function Message({ setModal, error, setErrorSubmitOrder }) {
  const { setCart } = useContext(CartContext);
  return (
    <div>
      {error && <Error title="An Error Occured!" message={error.message} />}
      {!error && (
        <div>
          <h2>Success!</h2>
          <p>Order Submitted Successfully!</p>
          <p>
            We will inform you the detail of your order in your email in a few
            minute.
          </p>
          <p>Thank you for your order.</p>
        </div>
      )}
      <div className="modal-actions">
        <button
          className="text-button"
          onClick={() => {
            setModal("");
            setErrorSubmitOrder(null);
            setCart([]);
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
}
