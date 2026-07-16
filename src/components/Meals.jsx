import { useContext } from "react";
import Error from "./Error";
import MealItem from "./MealItem";
import CartContext from "../store/CartContext";

export default function Meals({ isFetching, meals, error, setError }) {
  const { addToCart } = useContext(CartContext);
  return (
    <section id="meals">
      {isFetching && <p className="center">Loading Meals ...</p>}
      {!isFetching && error && (
        <Error
          title="An Error Occured!"
          message={
            error.message || "Failed to get Meals Please Try Again Later."
          }
          onConfirm={() => setError(null)}
        />
      )}
      {!isFetching && !error && meals.length === 0 && (
        <p className="center">No Meals Available.</p>
      )}
      {!isFetching && !error && meals.length > 0 && (
        <ul id="meals">
          {meals.map((meal) => (
            <MealItem key={meal.id} meal={meal} addToCart={addToCart} />
          ))}
        </ul>
      )}
    </section>
  );
}
