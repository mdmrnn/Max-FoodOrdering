export async function updateOrders(orderData) {
  const response = await fetch("http://localhost:3000/orders", {
    method: "POST",
    body: JSON.stringify({ order: orderData }),
    headers: {
      "Content-Type": "application/json",
    },
  });
  const resData = await response.json();
  if (!response.ok)
    throw new Error(
      resData.message || "Failed to post order. Please try again later",
    );
  return resData.message;
}
