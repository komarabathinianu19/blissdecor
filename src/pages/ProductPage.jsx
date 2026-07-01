

// import { useParams, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import products from "../data/productsData";
// import { useCart } from "../context/CartContext";
// import "./ProductPage.css";

// export default function ProductPage() {
//   const { id } = useParams();
//   const product = products.find((item) => item.id === Number(id));
//   const [quantity, setQuantity] = useState(1);
//   const { addToCart } = useCart();
//   const navigate = useNavigate();

//   if (!product) {
//     return (
//       <p style={{ padding: "80px", textAlign: "center" }}>
//         Product not found
//       </p>
//     );
//   }

//   const handleAddToCart = async () => {
//     if (quantity < 1) {
//       alert("Quantity must be at least 1");
//       return;
//     }

//     await addToCart(product, quantity, navigate);
//   };

//   return (
//     <main className="product-page">
//       <div className="product-box">
//         <div className="product-grid">
//           <div className="img-box">
//             <img src={product.image} alt={product.name} />
//           </div>

//           <div className="product-details">
//             <h2>{product.name}</h2>

//             <div className="product-price">₹{product.price}</div>

//             <p>
//               <strong>Delivery:</strong> {product.deliveryTime}
//             </p>

//             <p>{product.description}</p>

//             <div className="quantity-box">
//               <label>Quantity:</label>
//               <input
//                 type="number"
//                 min="1"
//                 value={quantity}
//                 onChange={(e) => setQuantity(Number(e.target.value))}
//               />
//             </div>

//             <button className="btn" onClick={handleAddToCart}>
//               Add to Cart
//             </button>

//             <button
//               className="btn"
//               style={{ marginLeft: "15px" }}
//               onClick={() => navigate("/cart")}
//             >
//               View Cart
//             </button>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }  













import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import "./ProductPage.css";

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const API_BASE_URL = "http://localhost:8084";

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE_URL}/api/products/${id}`);

        const contentType = res.headers.get("content-type");
        let data = null;

        if (contentType && contentType.includes("application/json")) {
          data = await res.json();
        }

        if (!res.ok) {
          throw new Error("Product not found");
        }

        setProduct(data);
      } catch (error) {
        console.error("Product fetch error:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    const authUser = JSON.parse(localStorage.getItem("authUser") || "null");

    if (!authUser) {
      alert("Please login first to add items to cart.");
      navigate("/profile");
      return;
    }

    if (!product) return;

    if (quantity < 1) {
      alert("Quantity must be at least 1");
      return;
    }

    const cartProduct = {
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.imageUrl,
      deliveryTime: product.deliveryTime,
      description: product.description,
    };

    await addToCart(cartProduct, quantity, navigate);
  };

  if (loading) {
    return (
      <p style={{ padding: "80px", textAlign: "center" }}>
        Loading product...
      </p>
    );
  }

  if (!product) {
    return (
      <p style={{ padding: "80px", textAlign: "center" }}>
        Product not found
      </p>
    );
  }

  return (
    <main className="product-page">
      <div className="product-box">
        <div className="product-grid">
          <div className="img-box">
            <img src={product.imageUrl} alt={product.name} />
          </div>

          <div className="product-details">
            <h2>{product.name}</h2>

            <div className="product-price">₹{product.price}</div>

            <p>
              <strong>Delivery:</strong> {product.deliveryTime}
            </p>

            <p>{product.description}</p>

            {product.stock !== null && product.stock !== undefined && (
              <p>
                <strong>Stock:</strong> {product.stock}
              </p>
            )}

            <div className="quantity-box">
              <label>Quantity:</label>
              <input
                type="number"
                min="1"
                max={product.stock || 999}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
            </div>

            <button className="btn" onClick={handleAddToCart}>
              Add to Cart
            </button>

            <button
              className="btn"
              style={{ marginLeft: "15px" }}
              onClick={() => navigate("/cart")}
            >
              View Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}