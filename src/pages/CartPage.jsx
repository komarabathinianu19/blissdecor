// import { useCart } from "../context/CartContext";
// import { useNavigate } from "react-router-dom";

// export default function CartPage() {
//   const { cart, removeFromCart, clearCart } = useCart();
//   const navigate = useNavigate();

//   const baseTotal = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0  
//   );

//   const handlingFee = 50;
//   const deliveryFee = 69;
//   const finalTotal = baseTotal + handlingFee + deliveryFee;

//   const handleCheckout = () => {
//     if (cart.length === 0) {
//       alert("Your cart is empty!");
//       return;
//     }
//     navigate("/checkout");
//   };

//   if (cart.length === 0) {
//     return (
//       <div style={{ padding: "50px", textAlign: "center" }}>
//         <h2>Your cart is empty</h2>
//         <p>Add some products to proceed.</p>
//       </div>
//     );
//   }

//   return (
//     <div style={{ maxWidth: "800px", margin: "30px auto", padding: "20px" }}>
//       <h2>Your Cart</h2>

//       <div>
//         {cart.map((item) => (
//           <div
//             key={item.id}
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               padding: "10px 0",
//               borderBottom: "1px solid #ccc",
//               gap: "10px",
//             }}
//           >
//             {/* Product Image */}
//             <div>
//               <img
//                 src={item.image} // Make sure your product object has an image property
//                 alt={item.name}
//                 style={{ width: "100px", height: "160px", objectFit: "cover", borderRadius: "5px" }}
//               />
//             </div>

//             {/* Product Info */}
//             <div style={{ flex: 1 }}>
//               <h4>{item.name}</h4>
//               <p>
//                 Quantity: {item.quantity} × ₹{item.price} = ₹
//                 {item.quantity * item.price}
//               </p>
//             </div>

//             {/* Remove Button */}
//             <button
//               onClick={() => removeFromCart(item.id)}
//               style={{
//                 background: "red",
//                 color: "white",
//                 border: "none",
//                 padding: "5px 10px",
//                 borderRadius: "5px",
//                 cursor: "pointer",
//               }}
//             >
//               Remove
//             </button>
//           </div>
//         ))}
//       </div>

//       {/* Fees and totals */}
//       <div style={{ marginTop: "20px", textAlign: "right" }}>
//         <p>Subtotal: ₹{baseTotal}</p>
//         <p>Handling Fee: ₹{handlingFee}</p>
//         <p>Delivery Fee: ₹{deliveryFee}</p>
//         <h3>Total: ₹{finalTotal}</h3>
//       </div>

//       {/* Buttons */}
//       <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
//         <button
//           onClick={clearCart}
//           style={{
//             padding: "10px 20px",
//             background: "#ccc",
//             border: "none",
//             borderRadius: "5px",
//             cursor: "pointer",
//           }}
//         >
//           Clear Cart
//         </button>
//         <button
//           onClick={handleCheckout}
//           style={{
//             padding: "10px 20px",
//             background: "#28a745",
//             color: "white",
//             border: "none",
//             borderRadius: "5px",
//             cursor: "pointer",
//           }}
//         >
//           Proceed to Checkout
//         </button>
//       </div>
//     </div>
//   );
// }
























import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const baseTotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  const handlingFee = 50;
  const deliveryFee = 69;
  const finalTotal = baseTotal + handlingFee + deliveryFee;

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }
    navigate("/checkout");
  };

  if (cart.length === 0) {
    return (
      <div style={{ padding: "50px", textAlign: "center" }}>
        <h2>Your cart is empty</h2>
        <p>Add some products to proceed.</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "30px auto", padding: "20px" }}>
      <h2>Your Cart</h2>

      <div>
        {cart.map((item) => (
          <div
            key={item.cartItemId}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "10px 0",
              borderBottom: "1px solid #ccc",
              gap: "10px",
            }}
          >
            <div>
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100px",
                  height: "160px",
                  objectFit: "cover",
                  borderRadius: "5px",
                }}
              />
            </div>

            <div style={{ flex: 1 }}>
              <h4>{item.name}</h4>
              <p>
                Quantity: {item.quantity} × ₹{item.price} = ₹
                {Number(item.quantity) * Number(item.price)}
              </p>
            </div>

            <button
              onClick={() => removeFromCart(item.cartItemId)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "20px", textAlign: "right" }}>
        <p>Subtotal: ₹{baseTotal}</p>
        <p>Handling Fee: ₹{handlingFee}</p>
        <p>Delivery Fee: ₹{deliveryFee}</p>
        <h3>Total: ₹{finalTotal}</h3>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
        <button
          onClick={clearCart}
          style={{
            padding: "10px 20px",
            background: "#ccc",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Clear Cart
        </button>
        <button
          onClick={handleCheckout}
          style={{
            padding: "10px 20px",
            background: "#28a745",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
