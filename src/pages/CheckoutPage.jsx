// import { useCart } from "../context/CartContext";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function CheckoutPage() {
//   const { cart, clearCart } = useCart();
//   const navigate = useNavigate();
//   console.log("CART DATA:", cart);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     address: "",
//     paymentMethod: "cod",
//   });

//   const [loading, setLoading] = useState(false);

//   const baseTotal = cart.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );
//   const handlingFee = 50;
//   const deliveryFee = 69;
//   const totalAmount = baseTotal + handlingFee + deliveryFee;

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const placeOrder = async () => {
//     if (!formData.name || !formData.email || !formData.address) {
//       alert("Please fill all details");
//       return;
//     }

//     if (cart.length === 0) {
//       alert("Your cart is empty");
//       return;
//     }

//     const orderData = {
//       name: formData.name,
//       email: formData.email,
//       address: formData.address,
//       cart,
//       subtotal: baseTotal,
//       handlingFee,
//       deliveryFee,
//       totalAmount,
//       paymentMethod: formData.paymentMethod,
//     };

//     try {
//       setLoading(true);
//       const res = await fetch("http://localhost:5000/place-order", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(orderData),
//       });

//       if (!res.ok) {
//         const errorData = await res.json();
//         throw new Error(errorData.message || "Order failed");
//       }

//       alert("Order placed successfully!");
//       clearCart();
//       navigate("/thankyou");
//     } catch (error) {
//       alert("Failed to place order: " + error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={{ maxWidth: "700px", margin: "30px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
//       <h2>Checkout</h2>

//       <input
//         name="name"
//         placeholder="Full Name"
//         value={formData.name}
//         onChange={handleChange}
//         style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
//       />

//       <input
//         name="email"
//         placeholder="Email"
//         value={formData.email}
//         onChange={handleChange}
//         style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
//       />

//       <textarea
//         name="address"
//         placeholder="Delivery Address"
//         value={formData.address}
//         onChange={handleChange}
//         style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
//       />

//       <select
//         name="paymentMethod"
//         value={formData.paymentMethod}
//         onChange={handleChange}
//         style={{ width: "100%", marginBottom: "20px", padding: "8px" }}
//       >
//         <option value="cod">Cash on Delivery</option>
//         <option value="online" disabled>
//           Online Payment (Coming Soon)
//         </option>
//       </select>

//       <h3>Order Summary</h3>
//       <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}>
//         <thead>
//           <tr>
//             <th style={{ borderBottom: "1px solid #ddd", textAlign: "left", padding: "8px" }}>Item Name</th>
//             <th style={{ borderBottom: "1px solid #ddd", padding: "8px" }}>Quantity</th>
//             <th style={{ borderBottom: "1px solid #ddd", padding: "8px" }}>Price</th>
//             <th style={{ borderBottom: "1px solid #ddd", padding: "8px" }}>Total</th>
//           </tr>
//         </thead>
//         <tbody>
//           {cart.map((item) => (
//             <tr key={item.id}>
//               <td style={{ padding: "8px" }}>{item.name}</td>
//               <td style={{ padding: "8px", textAlign: "center" }}>{item.quantity}</td>
//               <td style={{ padding: "8px", textAlign: "center" }}>₹{item.price}</td>
//               <td style={{ padding: "8px", textAlign: "center" }}>₹{item.price * item.quantity}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <p>Subtotal: ₹{baseTotal}</p>
//       <p>Handling Fee: ₹{handlingFee}</p>
//       <p>Delivery Fee: ₹{deliveryFee}</p>
//       <h3>Total: ₹{totalAmount}</h3>

//       <button
//         onClick={placeOrder}
//         disabled={loading}
//         style={{ padding: "10px 20px", fontSize: "16px", cursor: "pointer" }}
//       >
//         {loading ? "Placing Order..." : "Place Order"}
//       </button>
//     </div>
//   );
// }  



























// import { useCart } from "../context/CartContext";
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function CheckoutPage() {
//   const { cart, clearCart } = useCart();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     customerName: "",
//     email: "",
//     phone: "",
//     address: "",
//     paymentMethod: "COD",
//   });

//   const [loading, setLoading] = useState(false);

//   const subtotal = cart.reduce(
//     (sum, item) => sum + Number(item.price) * Number(item.quantity),
//     0
//   );

//   const handlingFee = 50;
//   const deliveryFee = 69;
//   const deliveryCharge = handlingFee + deliveryFee;
//   const totalAmount = subtotal + deliveryCharge;

//   const handleChange = (e) => {
//     setFormData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const placeOrder = async () => {
//     if (!formData.customerName || !formData.email || !formData.phone || !formData.address) {
//       alert("Please fill all details");
//       return;
//     }

//     if (cart.length === 0) {
//       alert("Your cart is empty");
//       return;
//     }

//     const orderPayload = {
//       customerName: formData.customerName,
//       email: formData.email,
//       phone: formData.phone,
//       address: formData.address,
//       paymentMethod: formData.paymentMethod,
//       paymentStatus: formData.paymentMethod === "COD" ? "PENDING" : "PAID",
//       subtotal: subtotal,
//       deliveryCharge: deliveryCharge,
//       totalAmount: totalAmount,
//       items: cart.map((item) => ({
//         productId: item.id,
//         productName: item.name,
//         category: item.category || "",
//         price: Number(item.price),
//         quantity: Number(item.quantity),
//         productImage: item.image || "",
//       })),
//     };

//     try {
//       setLoading(true);

//       const res = await fetch("http://localhost:8084/api/orders/save", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(orderPayload),
//       });

//       const contentType = res.headers.get("content-type");
//       let data;

//       if (contentType && contentType.includes("application/json")) {
//         data = await res.json();
//       } else {
//         data = await res.text();
//       }

//       if (!res.ok) {
//         throw new Error(
//           typeof data === "string" ? data : data.message || "Order failed"
//         );
//       }

//       alert("Order placed successfully!");
//       clearCart();

//       if (data && data.id) {
//         navigate("/thankyou", {
//           state: {
//             orderId: data.id,
//             orderData: data,
//           },
//         });
//       } else {
//         navigate("/thankyou");
//       }
//     } catch (error) {
//       console.error("Order save error:", error);
//       alert("Failed to place order: " + error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div
//       style={{
//         maxWidth: "700px",
//         margin: "30px auto",
//         padding: "20px",
//         border: "1px solid #ddd",
//         borderRadius: "8px",
//         background: "#fff",
//       }}
//     >
//       <h2>Checkout</h2>

//       <input
//         name="customerName"
//         placeholder="Full Name"
//         value={formData.customerName}
//         onChange={handleChange}
//         style={{
//           width: "100%",
//           marginBottom: "10px",
//           padding: "10px",
//           boxSizing: "border-box",
//         }}
//       />

//       <input
//         name="email"
//         type="email"
//         placeholder="Email"
//         value={formData.email}
//         onChange={handleChange}
//         style={{
//           width: "100%",
//           marginBottom: "10px",
//           padding: "10px",
//           boxSizing: "border-box",
//         }}
//       />

//       <input
//         name="phone"
//         placeholder="Phone Number"
//         value={formData.phone}
//         onChange={handleChange}
//         style={{
//           width: "100%",
//           marginBottom: "10px",
//           padding: "10px",
//           boxSizing: "border-box",
//         }}
//       />

//       <textarea
//         name="address"
//         placeholder="Delivery Address"
//         value={formData.address}
//         onChange={handleChange}
//         rows={4}
//         style={{
//           width: "100%",
//           marginBottom: "10px",
//           padding: "10px",
//           boxSizing: "border-box",
//           resize: "vertical",
//         }}
//       />

//       <select
//         name="paymentMethod"
//         value={formData.paymentMethod}
//         onChange={handleChange}
//         style={{
//           width: "100%",
//           marginBottom: "20px",
//           padding: "10px",
//           boxSizing: "border-box",
//         }}
//       >
//         <option value="COD">Cash on Delivery</option>
//         <option value="ONLINE" disabled>
//           Online Payment (Coming Soon)
//         </option>
//       </select>

//       <h3>Order Summary</h3>

//       <table
//         style={{
//           width: "100%",
//           borderCollapse: "collapse",
//           marginBottom: "20px",
//         }}
//       >
//         <thead>
//           <tr>
//             <th
//               style={{
//                 borderBottom: "1px solid #ddd",
//                 textAlign: "left",
//                 padding: "8px",
//               }}
//             >
//               Item Name
//             </th>
//             <th
//               style={{
//                 borderBottom: "1px solid #ddd",
//                 padding: "8px",
//               }}
//             >
//               Quantity
//             </th>
//             <th
//               style={{
//                 borderBottom: "1px solid #ddd",
//                 padding: "8px",
//               }}
//             >
//               Price
//             </th>
//             <th
//               style={{
//                 borderBottom: "1px solid #ddd",
//                 padding: "8px",
//               }}
//             >
//               Total
//             </th>
//           </tr>
//         </thead>

//         <tbody>
//           {cart.map((item) => (
//             <tr key={item.id}>
//               <td style={{ padding: "8px" }}>{item.name}</td>
//               <td style={{ padding: "8px", textAlign: "center" }}>
//                 {item.quantity}
//               </td>
//               <td style={{ padding: "8px", textAlign: "center" }}>
//                 ₹{item.price}
//               </td>
//               <td style={{ padding: "8px", textAlign: "center" }}>
//                 ₹{Number(item.price) * Number(item.quantity)}
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>

//       <p>Subtotal: ₹{subtotal}</p>
//       <p>Handling Fee: ₹{handlingFee}</p>
//       <p>Delivery Fee: ₹{deliveryFee}</p>
//       <h3>Total: ₹{totalAmount}</h3>

//       <button
//         onClick={placeOrder}
//         disabled={loading}
//         style={{
//           padding: "12px 20px",
//           fontSize: "16px",
//           cursor: loading ? "not-allowed" : "pointer",
//           background: loading ? "#888" : "#222",
//           color: "#fff",
//           border: "none",
//           borderRadius: "6px",
//         }}
//       >
//         {loading ? "Placing Order..." : "Place Order"}
//       </button>
//     </div>
//   );
// }


























import { useCart } from "../context/CartContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CheckoutPage() {
  const { cart, clearCart, refreshCart } = useCart();
  const navigate = useNavigate();

  const currentUserEmail = localStorage.getItem("userEmail") || "";

  const [formData, setFormData] = useState({
    customerName: "",
    email: currentUserEmail,
    phone: "",
    address: "",
    paymentMethod: "COD",
  });

  const [loading, setLoading] = useState(false);

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity),
    0
  );

  const handlingFee = 50;
  const deliveryFee = 69;
  const deliveryCharge = handlingFee + deliveryFee;
  const totalAmount = subtotal + deliveryCharge;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const placeOrder = async () => {
    if (!formData.customerName || !formData.email || !formData.phone || !formData.address) {
      alert("Please fill all details");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    const orderPayload = {
      customerName: formData.customerName,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      paymentMethod: formData.paymentMethod,
      paymentStatus: formData.paymentMethod === "COD" ? "PENDING" : "PAID",
      subtotal: subtotal,
      deliveryCharge: deliveryCharge,
      totalAmount: totalAmount,
      items: cart.map((item) => ({
        productId: item.id,
        productName: item.name,
        category: item.category || "",
        price: Number(item.price),
        quantity: Number(item.quantity),
        productImage: item.image || "",
      })),
    };

    try {
      setLoading(true);

      const res = await fetch("http://localhost:8084/api/orders/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderPayload),
      });

      const contentType = res.headers.get("content-type");
      let data;

      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
      } else {
        data = await res.text();
      }

      if (!res.ok) {
        throw new Error(
          typeof data === "string" ? data : data.message || "Order failed"
        );
      }

      await clearCart();
      await refreshCart();

      alert("Order placed successfully!");

      if (data && data.id) {
        navigate("/thankyou", {
          state: {
            orderId: data.id,
            orderData: data,
          },
        });
      } else {
        navigate("/thankyou");
      }
    } catch (error) {
      console.error("Order save error:", error);
      alert("Failed to place order: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        background: "#fff",
      }}
    >
      <h2>Checkout</h2>

      <input
        name="customerName"
        placeholder="Full Name"
        value={formData.customerName}
        onChange={handleChange}
        style={{
          width: "100%",
          marginBottom: "10px",
          padding: "10px",
          boxSizing: "border-box",
        }}
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        style={{
          width: "100%",
          marginBottom: "10px",
          padding: "10px",
          boxSizing: "border-box",
        }}
      />

      <input
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
        style={{
          width: "100%",
          marginBottom: "10px",
          padding: "10px",
          boxSizing: "border-box",
        }}
      />

      <textarea
        name="address"
        placeholder="Delivery Address"
        value={formData.address}
        onChange={handleChange}
        rows={4}
        style={{
          width: "100%",
          marginBottom: "10px",
          padding: "10px",
          boxSizing: "border-box",
          resize: "vertical",
        }}
      />

      <select
        name="paymentMethod"
        value={formData.paymentMethod}
        onChange={handleChange}
        style={{
          width: "100%",
          marginBottom: "20px",
          padding: "10px",
          boxSizing: "border-box",
        }}
      >
        <option value="COD">Cash on Delivery</option>
        <option value="ONLINE" disabled>
          Online Payment (Coming Soon)
        </option>
      </select>

      <h3>Order Summary</h3>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginBottom: "20px",
        }}
      >
        <thead>
          <tr>
            <th style={{ borderBottom: "1px solid #ddd", textAlign: "left", padding: "8px" }}>
              Item Name
            </th>
            <th style={{ borderBottom: "1px solid #ddd", padding: "8px" }}>
              Quantity
            </th>
            <th style={{ borderBottom: "1px solid #ddd", padding: "8px" }}>
              Price
            </th>
            <th style={{ borderBottom: "1px solid #ddd", padding: "8px" }}>
              Total
            </th>
          </tr>
        </thead>

        <tbody>
          {cart.map((item) => (
            <tr key={item.cartItemId || item.id}>
              <td style={{ padding: "8px" }}>{item.name}</td>
              <td style={{ padding: "8px", textAlign: "center" }}>{item.quantity}</td>
              <td style={{ padding: "8px", textAlign: "center" }}>₹{item.price}</td>
              <td style={{ padding: "8px", textAlign: "center" }}>
                ₹{Number(item.price) * Number(item.quantity)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>Subtotal: ₹{subtotal}</p>
      <p>Handling Fee: ₹{handlingFee}</p>
      <p>Delivery Fee: ₹{deliveryFee}</p>
      <h3>Total: ₹{totalAmount}</h3>

      <button
        onClick={placeOrder}
        disabled={loading}
        style={{
          padding: "12px 20px",
          fontSize: "16px",
          cursor: loading ? "not-allowed" : "pointer",
          background: loading ? "#888" : "#222",
          color: "#fff",
          border: "none",
          borderRadius: "6px",
        }}
      >
        {loading ? "Placing Order..." : "Place Order"}
      </button>
    </div>
  );
}