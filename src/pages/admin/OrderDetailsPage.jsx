import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function OrderDetailsPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = "http://localhost:8084";

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE_URL}/api/orders/${id}`);

        const contentType = res.headers.get("content-type") || "";
        const data = contentType.includes("application/json")
          ? await res.json()
          : await res.text();

        if (!res.ok) {
          throw new Error(typeof data === "string" ? data : "Failed to fetch order");
        }

        setOrder(data);
      } catch (error) {
        console.error("Order details fetch error:", error);
        setOrder(null);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading order details...</p>;
  }

  if (!order) {
    return <p style={{ padding: "20px" }}>Order not found.</p>;
  }

  return (
    <div>
      <h1 style={styles.title}>Order Details</h1>
      <p style={styles.subtitle}>Order #{order.id}</p>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Customer Information</h3>
        <p><strong>Name:</strong> {order.customerName}</p>
        <p><strong>Email:</strong> {order.email}</p>
        <p><strong>Phone:</strong> {order.phone || "-"}</p>
        <p><strong>Address:</strong> {order.address}</p>
        <p><strong>Order Status:</strong> {order.orderStatus}</p>
        <p><strong>Payment Method:</strong> {order.paymentMethod || "-"}</p>
        <p><strong>Payment Status:</strong> {order.paymentStatus || "-"}</p>
        <p><strong>Subtotal:</strong> ₹{order.subtotal || 0}</p>
        <p><strong>Delivery Charge:</strong> ₹{order.deliveryCharge || 0}</p>
        <p><strong>Total Amount:</strong> ₹{order.totalAmount || 0}</p>
        <p>
          <strong>Created At:</strong>{" "}
          {order.createdAt ? new Date(order.createdAt).toLocaleString() : "-"}
        </p>
      </div>

      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Ordered Items</h3>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Image</th>
              <th style={styles.th}>Product</th>
              <th style={styles.th}>Category</th>
              <th style={styles.th}>Price</th>
              <th style={styles.th}>Quantity</th>
              <th style={styles.th}>Item Total</th>
            </tr>
          </thead>
          <tbody>
            {(order.items || []).map((item) => (
              <tr key={item.id}>
                <td style={styles.td}>
                  {item.productImage ? (
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                        borderRadius: "8px",
                      }}
                    />
                  ) : (
                    "-"
                  )}
                </td>
                <td style={styles.td}>{item.productName}</td>
                <td style={styles.td}>{item.category || "-"}</td>
                <td style={styles.td}>₹{item.price}</td>
                <td style={styles.td}>{item.quantity}</td>
                <td style={styles.td}>₹{item.itemTotal}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {(!order.items || order.items.length === 0) && (
          <p style={{ marginTop: "14px" }}>No items found for this order.</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  title: {
    margin: 0,
    fontSize: 34,
    color: "#1f1a17",
    fontFamily: "Playfair Display, serif",
  },
  subtitle: {
    marginTop: 8,
    color: "#6d655d",
    marginBottom: 24,
  },
  card: {
    background: "#fff",
    borderRadius: 18,
    padding: 24,
    marginBottom: 20,
    boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
  },
  cardTitle: {
    marginTop: 0,
    marginBottom: 16,
    color: "#1f1a17",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: 12,
  },
  th: {
    textAlign: "left",
    padding: "12px",
    background: "#f4eee8",
  },
  td: {
    padding: "12px",
    borderTop: "1px solid #eee",
  },
};