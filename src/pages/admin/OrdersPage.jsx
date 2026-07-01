// export default function OrdersPage() {
//   const orders = [
//     { id: 101, customer: "Hari", total: 2599, status: "Placed", date: "Today" },
//     { id: 102, customer: "Raj", total: 1899, status: "Shipped", date: "Today" },
//     { id: 103, customer: "Anu", total: 3299, status: "Pending", date: "Today" },
//   ];

//   return (
//     <div>
//       <h1 style={styles.title}>Orders</h1>
//       <p style={styles.subtitle}>Today’s order overview</p>

//       <div style={styles.tableWrap}>
//         <table style={styles.table}>
//           <thead>
//             <tr>
//               <th style={styles.th}>Order ID</th>
//               <th style={styles.th}>Customer</th>
//               <th style={styles.th}>Total</th>
//               <th style={styles.th}>Status</th>
//               <th style={styles.th}>Date</th>
//             </tr>
//           </thead>
//           <tbody>
//             {orders.map((order) => (
//               <tr key={order.id}>
//                 <td style={styles.td}>#{order.id}</td>
//                 <td style={styles.td}>{order.customer}</td>
//                 <td style={styles.td}>₹{order.total}</td>
//                 <td style={styles.td}>{order.status}</td>
//                 <td style={styles.td}>{order.date}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   title: {
//     margin: 0,
//     fontSize: 34,
//     color: "#1f1a17",
//     fontFamily: "Playfair Display, serif",
//   },
//   subtitle: {
//     marginTop: 8,
//     color: "#6d655d",
//     marginBottom: 24,
//   },
//   tableWrap: {
//     background: "#fff",
//     borderRadius: 18,
//     overflow: "hidden",
//     boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
//   },
//   table: {
//     width: "100%",
//     borderCollapse: "collapse",
//   },
//   th: {
//     textAlign: "left",
//     padding: "16px",
//     background: "#f4eee8",
//     color: "#1f1a17",
//   },
//   td: {
//     padding: "16px",
//     borderTop: "1px solid #eee",
//     color: "#444",
//   },
// };  




















import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const API_BASE_URL = "http://localhost:8084";

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/api/orders`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error("Failed to fetch orders");
      }

      setOrders(data || []);
    } catch (error) {
      console.error("Orders fetch error:", error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/orders/${orderId}/status?status=${encodeURIComponent(newStatus)}`,
        {
          method: "PUT",
        }
      );

      const contentType = res.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await res.json()
        : await res.text();

      if (!res.ok) {
        throw new Error(typeof data === "string" ? data : "Failed to update status");
      }

      fetchOrders();
    } catch (error) {
      console.error("Update status error:", error);
      alert(error.message || "Failed to update status");
    }
  };

  if (loading) {
    return <p style={{ padding: "20px" }}>Loading orders...</p>;
  }

  return (
    <div>
      <h1 style={styles.title}>Orders</h1>
      <p style={styles.subtitle}>Real orders from MySQL</p>

      <div style={styles.tableWrap}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Order ID</th>
              <th style={styles.th}>Customer</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Phone</th>
              <th style={styles.th}>Total</th>
              <th style={styles.th}>Payment</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td style={styles.td}>#{order.id}</td>
                <td style={styles.td}>{order.customerName}</td>
                <td style={styles.td}>{order.email}</td>
                <td style={styles.td}>{order.phone || "-"}</td>
                <td style={styles.td}>₹{order.totalAmount || 0}</td>
                <td style={styles.td}>{order.paymentStatus || "PENDING"}</td>
                <td style={styles.td}>
                  <select
                    value={order.orderStatus || "ORDERED"}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    style={styles.select}
                  >
                    <option value="ORDERED">ORDERED</option>
                    <option value="PACKED">PACKED</option>
                    <option value="OUT_FOR_DELIVERY">OUT_FOR_DELIVERY</option>
                    <option value="DELIVERED">DELIVERED</option>
                  </select>
                </td>
                <td style={styles.td}>
                  {order.createdAt
                    ? new Date(order.createdAt).toLocaleString()
                    : "-"}
                </td>
                <td style={styles.td}>
                  <button
                    style={styles.viewBtn}
                    onClick={() => navigate(`/admin/orders/${order.id}`)}
                  >
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {orders.length === 0 && (
          <p style={{ padding: "20px" }}>No orders found.</p>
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
  tableWrap: {
    background: "#fff",
    borderRadius: 18,
    overflow: "hidden",
    boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    padding: "16px",
    background: "#f4eee8",
    color: "#1f1a17",
  },
  td: {
    padding: "16px",
    borderTop: "1px solid #eee",
    color: "#444",
    verticalAlign: "middle",
  },
  select: {
    padding: "8px 10px",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },
  viewBtn: {
    border: "none",
    background: "#1f1a17",
    color: "#fff",
    padding: "10px 14px",
    borderRadius: "10px",
    cursor: "pointer",
  },
};
