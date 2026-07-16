import { useGetMeals } from "./hooks/useGetMeals.js";
import { useContext, useState } from "react";
// import Error from "./components/Error";
import Modal from "./components/Modal";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout.jsx";
import Message from "./components/Message.jsx";
import Header from "./components/Header.jsx";
import Meals from "./components/Meals.jsx";
import CartContext from "./store/CartContext.jsx";

function App() {
  const [modal, setModal] = useState("");
  const [errorSubmitOrder, setErrorSubmitOrder] = useState();
  const { cart } = useContext(CartContext);
  const { meals, isFetching, error, setError } = useGetMeals();

  // console.log(cart);

  let cartTotal = { meals: 0, price: 0 };
  cart.forEach((cartItem) => {
    const mealItem = meals.find((meal) => meal.id === cartItem.id);
    cartTotal.price += mealItem.price * cartItem.quantity;
    cartTotal.meals += cartItem.quantity;
  });

  return (
    <>
      <Modal
        open={modal === "cart" || modal === "checkout" || modal === "message"}
        onClose={() => setModal("")}
      >
        {modal === "cart" && (
          <Cart cartTotal={cartTotal.price} meals={meals} setModal={setModal} />
        )}
        {modal === "checkout" && (
          <Checkout
            cartTotal={cartTotal.price}
            setModal={setModal}
            setErrorSubmitOrder={setErrorSubmitOrder}
          />
        )}
        {modal === "message" && (
          <Message
            setModal={setModal}
            error={errorSubmitOrder}
            setErrorSubmitOrder={setErrorSubmitOrder}
          />
        )}
      </Modal>
      <Header setModal={setModal} cartLen={cartTotal.meals} />
      <main>
        <Meals
          isFetching={isFetching}
          meals={meals}
          error={error}
          setError={setError}
        />
      </main>
    </>
  );
}

export default App;
