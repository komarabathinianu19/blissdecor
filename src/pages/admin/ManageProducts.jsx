import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ManageProducts() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = "http://localhost:8084";

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/api/products`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      setProducts(data || []);
    } catch (error) {
      console.error("Fetch products error:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this product?");
    if (!confirmed) return;

    try {
      const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {
        method: "DELETE",
      });

      const text = await response.text();

      if (!response.ok) {
        throw new Error(text || "Failed to delete product");
      }

      alert("Product deleted successfully");
      fetchProducts();
    } catch (error) {
      console.error("Delete product error:", error);
      alert(error.message || "Failed to delete product");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.wrapper}>
        <div style={styles.headerRow}>
          <div>
            <h2 style={styles.title}>Manage Products</h2>
            <p style={styles.subtitle}>View, edit, and delete products</p>
          </div>

          <button
            style={styles.addButton}
            onClick={() => navigate("/admin/add-product")}
          >
            + Add Product
          </button>
        </div>

        {loading ? (
          <p style={styles.empty}>Loading products...</p>
        ) : products.length === 0 ? (
          <p style={styles.empty}>No products found.</p>
        ) : (
          <div style={styles.grid}>
            {products.map((item) => (
              <div key={item.id} style={styles.card}>
                <div style={styles.imageBox}>
                  <img src={item.imageUrl} alt={item.name} style={styles.image} />
                </div>

                <h4 style={styles.productName}>{item.name}</h4>
                <p style={styles.info}><strong>Category:</strong> {item.category}</p>
                <p style={styles.info}><strong>Price:</strong> ₹{item.price}</p>
                <p style={styles.info}><strong>Stock:</strong> {item.stock}</p>
                <p style={styles.info}><strong>Delivery:</strong> {item.deliveryTime}</p>

                <div style={styles.actions}>
                  <button
                    style={styles.editBtn}
                    onClick={() => navigate(`/admin/edit-product/${item.id}`)}
                  >
                    Edit
                  </button>

                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f6f1eb",
    padding: "30px 20px",
  },
  wrapper: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
    gap: "12px",
    flexWrap: "wrap",
  },
  title: {
    margin: 0,
    fontSize: "32px",
    fontFamily: "Playfair Display, serif",
    color: "#1f1a17",
  },
  subtitle: {
    marginTop: "8px",
    color: "#6d655d",
  },
  addButton: {
    padding: "12px 18px",
    border: "none",
    borderRadius: "12px",
    background: "#1f1a17",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  },
  empty: {
    textAlign: "center",
    padding: "40px",
    color: "#666",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "22px",
  },
  card: {
    background: "#fff",
    borderRadius: "18px",
    padding: "16px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.07)",
  },
  imageBox: {
    width: "100%",
    height: "250px",
    overflow: "hidden",
    borderRadius: "14px",
    background: "#f0f0f0",
    marginBottom: "12px",
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  productName: {
    margin: "0 0 10px",
    color: "#1f1a17",
  },
  info: {
    margin: "6px 0",
    color: "#4d4742",
    fontSize: "14px",
  },
  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "14px",
  },
  editBtn: {
    flex: 1,
    padding: "10px",
    border: "none",
    borderRadius: "10px",
    background: "#c7a17a",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  },
  deleteBtn: {
    flex: 1,
    padding: "10px",
    border: "none",
    borderRadius: "10px",
    background: "#a94442",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  },
};