// import Error from "./Error.jsx";

import Meals from "./Meals.jsx";
import Error from "./Error.jsx";

export default function AvailableMeals({
  addToCart,
  error,
  isFetching,
  meals,
}) {
  if (error) {
    return <Error title="An error occured!" message={error.message} />;
  }

  return <Meals isFetching={isFetching} meals={meals} addToCart={addToCart} />;
}
