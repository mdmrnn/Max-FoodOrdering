import { useEffect, useState } from "react";

export function useGetMeals() {
  const [meals, setMeals] = useState([]);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getMeals() {
      setIsFetching(true);
      try {
        const response = await fetch("http://localhost:3000/meals");
        const data = await response.json();

        if (!response.ok)
          throw new Error(data.message || "Failed to fetch meals");

        setMeals(data);
      } catch (err) {
        setError({
          message:
            err.message || "Could not fetch meals, please try again later.",
        });
      } finally {
        setIsFetching(false);
      }
    }
    getMeals();
  }, []);

  return {
    meals,
    isFetching,
    error,
    setError,
  };
}
