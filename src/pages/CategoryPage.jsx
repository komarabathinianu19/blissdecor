// import { useParams, Link, useNavigate } from "react-router-dom";
// import { useState } from "react";
// import products from "../data/productsData";

// export default function CategoryPage() {
//   const { categoryName } = useParams();
//   const navigate = useNavigate();
//   const [sortOrder, setSortOrder] = useState("");

//   let filteredProducts = products.filter(
//     (item) => item.category === categoryName
//   );

//   // SORT PRODUCTS
//   if (sortOrder === "low-high") {
//     filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
//   } else if (sortOrder === "high-low") {
//     filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
//   }

//   return (
//     <>
//       {/* ===== CSS ===== */}
//       <style>{`


//         body {
//        background-color: #f6f1eb;
//         margin: 0;
//         color: 2e2e2e;
//        }


//         section {
//           max-width: 1200px;
//           margin: 40px auto;
//           padding: 0 20px;
//         }

//         .title {
//           text-align: center;
//           margin-bottom: 15px;
//           font-size: 28px;
//           font-weight: bold;
//           color: #2e2e2e;
//         }

//         .sort-bar {
//           display: flex;
//           justify-content: flex-end;
//           margin-bottom: 20px;
//         }

//         .sort-bar select {
//           padding: 8px 12px;
//           border-radius: 6px;
//           border: 1px solid #ccc;
//           font-size: 14px;
//         }

//         .category-grid {
//           display: grid;
//           grid-template-columns: repeat(4, 1fr);
//           gap: 42px;
//         }

//         .category-card {
//            background: #fff;
//            border: 1px solid #e5e5e5;
//            border-radius: 14px;
//            padding: 14px;
//            text-align: center;
//            box-shadow: 0 4px 10px rgba(0,0,0,0.05);
//            display: flex;
//            flex-direction: column;
//             overflow: hidden; /* ensures nothing sticks out */
//          }



//          .category-img {
//            width: 100%;
//            height: 350px; /* or your desired height */
//            overflow: hidden;
//            border-radius: 10px;
//            margin-bottom: 10px;
//         }
//         .category-img img {
//            width: 100%;
//            height: 100%;
//            object-fit: cover;
//            display: block; /* important to remove extra inline space */
//         }


//         .category-card h4 {
//           font-size: 16px;
//           margin: 6px 0;
//         }

//         .category-card p {
//           font-size: 15px;
//           font-weight: bold;
//           margin-bottom: 10px;
//         }

//         .add-cart {
//           display: block;
//           width: 100%;
//           padding: 10px;
//           border-radius: 8px;
//           background: #c7a17a;
//           color: #fff;
//           border: none;
//           font-size: 14px;
//           cursor: pointer;
//           transition: background 0.3s;
//         }

//         .add-cart:hover {
//           background: #c7a17a;
//         }

//         /* TABLET */
//         @media (max-width: 992px) {
//           .category-grid {
//             grid-template-columns: repeat(2, 1fr);
//           }
//         }

//         /* MOBILE */
//         @media (max-width: 576px) {
//           .category-grid {
//             grid-template-columns: 1fr;
//           }

//           .category-img {
//             height: 280px;
//           }
//         }


//       `}</style>

//       {/* ===== CONTENT ===== */}
//       <section>

// <h2 className="title">
//   { categoryName.replace("-", " ").toUpperCase()}
// </h2>



//         {/* SORT */}
//         <div className="sort-bar">
//           <select onChange={(e) => setSortOrder(e.target.value)}>
//             <option value="">Sort By</option>
//             <option value="low-high">Price: Low to High</option>
//             <option value="high-low">Price: High to Low</option>
//           </select>
//         </div>

//         {/* PRODUCTS */}
//         <div className="category-grid">
//           {filteredProducts.map((item) => (
//             <div key={item.id} className="category-card">
//               <Link to={`/product/${item.id}`}>
//                 <div className="category-img">
//                   <img src={item.image} alt={item.name} />
//                 </div>
//               </Link>

//               <h4>{item.name}</h4>
//               <p>₹{item.price}</p>

//               <button
//                 className="add-cart"
//                 onClick={() => navigate(`/product/${item.id}`)}
//               >
//                 View Product Details
//               </button>
//             </div>
//           ))}
//         </div>
//       </section>
//     </>
//   );
// }  












import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function CategoryPage() {
  const { categoryName } = useParams();
  const [sortOrder, setSortOrder] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = "http://localhost:8084";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE_URL}/api/products`);

        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error("Category fetch error:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const normalize = (value) =>
    (value || "").toLowerCase().trim().replace(/\s+/g, "-");

  const categoryAliases = {
    "home-decors": ["home-decors", "home-decor", "home decor", "home decors"],
    "wall-decor": ["wall-decor", "wall decor", "wall-decors"],
    "scented-candles": ["scented-candles", "scented candle", "scented candles"],
    vases: ["vases", "vase"],
    mirrors: ["mirrors", "mirror"],
    clocks: ["clocks", "clock"],
  };

  let filteredProducts = [...products];

  if (categoryName) {
    const allowedCategories = categoryAliases[categoryName] || [categoryName];
    filteredProducts = products.filter((item) =>
      allowedCategories.includes(normalize(item.category))
    );
  }

  if (sortOrder === "low-high") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high-low") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  }

  if (loading) {
    return (
      <div style={{ padding: "60px", textAlign: "center" }}>
        Loading products...
      </div>
    );
  }

  return (
    <section
      style={{
        backgroundColor: "#f6f1eb",
        minHeight: "100vh",
        padding: "40px 30px",
      }}
    >
      <div style={{ maxWidth: "1300px", margin: "0 auto" }}>
        <h1
          style={{
            textAlign: "center",
            fontSize: "48px",
            marginBottom: "40px",
            color: "#1f1a17",
          }}
        >
          {categoryName ? categoryName.replace(/-/g, " ").toUpperCase() : "ALL PRODUCTS"}
        </h1>

        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "30px" }}>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            style={{
              padding: "12px 16px",
              borderRadius: "10px",
              border: "1px solid #ddd",
              fontSize: "16px",
            }}
          >
            <option value="">Sort By</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>

        {filteredProducts.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: "28px", color: "#6d655d" }}>
            No products found.
          </p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "28px",
            }}
          >
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                style={{
                  background: "#fff",
                  borderRadius: "20px",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
                  overflow: "hidden",
                  transition: "0.3s",
                }}
              >
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  style={{
                    width: "100%",
                    height: "260px",
                    objectFit: "cover",
                  }}
                />

                <div style={{ padding: "18px" }}>
                  <h3 style={{ margin: "0 0 10px", color: "#1f1a17" }}>
                    {product.name}
                  </h3>
                  <p style={{ margin: "0 0 10px", color: "#7a726a" }}>
                    ₹{product.price}
                  </p>

                  <Link
                    to={`/product/${product.id}`}
                    style={{
                      display: "inline-block",
                      marginTop: "10px",
                      textDecoration: "none",
                      background: "#1f1a17",
                      color: "#fff",
                      padding: "10px 16px",
                      borderRadius: "10px",
                    }}
                  >
                    View Product
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}