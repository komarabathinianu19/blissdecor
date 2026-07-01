export default function OrderSummary({ cart }) {
  return (
    <div>
      <h3>Order Summary</h3>
      {cart.map((item) => (
        <p key={item.id}>
          {item.title} × {item.quantity}
        </p>
      ))}
    </div>
  );
}