// import { useNavigate } from "react-router-dom";

// export default function AdminDashboard() {
//   const navigate = useNavigate();

//   return (
//     <div style={styles.page}>
//       <div style={styles.headerRow}>
//         <div>
//           <h1 style={styles.title}>Admin Dashboard</h1>
//           <p style={styles.subtitle}>Manage products and track orders</p>
//         </div>
//       </div>

//       <div style={styles.statsGrid}>
//         <div style={styles.statCard}>
//           <h3 style={styles.statTitle}>Today’s Orders</h3>
//           <p style={styles.statValue}>12</p>
//         </div>

//         <div style={styles.statCard}>
//           <h3 style={styles.statTitle}>Total Orders</h3>
//           <p style={styles.statValue}>148</p>
//         </div>

//         <div style={styles.statCard}>
//           <h3 style={styles.statTitle}>Products</h3>
//           <p style={styles.statValue}>49</p>
//         </div>

//         <div style={styles.statCard}>
//           <h3 style={styles.statTitle}>Pending Orders</h3>
//           <p style={styles.statValue}>7</p>
//         </div>
//       </div>

//       <div style={styles.grid}>
//         <button style={styles.button} onClick={() => navigate("/admin/add-product")}>
//           Add Product
//         </button>

//         <button style={styles.button} onClick={() => navigate("/admin/manage-products")}>
//           Manage Products
//         </button>

//         <button style={styles.button} onClick={() => navigate("/admin/orders")}>
//           View Orders
//         </button>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   page: {
//     minHeight: "100%",
//   },
//   headerRow: {
//     marginBottom: 28,
//   },
//   title: {
//     margin: 0,
//     fontSize: 36,
//     fontFamily: "Playfair Display, serif",
//     color: "#1f1a17",
//   },
//   subtitle: {
//     marginTop: 8,
//     color: "#6d655d",
//   },
//   statsGrid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//     gap: 16,
//     marginBottom: 30,
//   },
//   statCard: {
//     background: "#fff",
//     padding: 22,
//     borderRadius: 18,
//     boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
//   },
//   statTitle: {
//     margin: 0,
//     fontSize: 16,
//     color: "#6d655d",
//   },
//   statValue: {
//     margin: "12px 0 0",
//     fontSize: 32,
//     fontWeight: 700,
//     color: "#1f1a17",
//   },
//   grid: {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
//     gap: 16,
//   },
//   button: {
//     padding: 18,
//     border: "none",
//     borderRadius: 14,
//     background: "#1f1a17",
//     color: "#fff",
//     fontWeight: 600,
//     cursor: "pointer",
//   },
// };  






















import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    todaysOrders: 0,
    totalOrders: 0,
    totalProducts: 0,
    pendingOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = "http://localhost:8084";

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE_URL}/api/orders/stats/admin`);

        const contentType = res.headers.get("content-type") || "";
        const data = contentType.includes("application/json")
          ? await res.json()
          : await res.text();

        if (!res.ok) {
          throw new Error(typeof data === "string" ? data : "Failed to fetch stats");
        }

        setStats({
          todaysOrders: data.todaysOrders || 0,
          totalOrders: data.totalOrders || 0,
          totalProducts: data.totalProducts || 0,
          pendingOrders: data.pendingOrders || 0,
        });
      } catch (error) {
        console.error("Admin stats fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.headerRow}>
        <div>
          <h1 style={styles.title}>Admin Dashboard</h1>
          <p style={styles.subtitle}>Manage products and track orders</p>
        </div>
      </div>

      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <h3 style={styles.statTitle}>Today’s Orders</h3>
          <p style={styles.statValue}>
            {loading ? "..." : stats.todaysOrders}
          </p>
        </div>

        <div style={styles.statCard}>
          <h3 style={styles.statTitle}>Total Orders</h3>
          <p style={styles.statValue}>
            {loading ? "..." : stats.totalOrders}
          </p>
        </div>

        <div style={styles.statCard}>
          <h3 style={styles.statTitle}>Products</h3>
          <p style={styles.statValue}>
            {loading ? "..." : stats.totalProducts}
          </p>
        </div>

        <div style={styles.statCard}>
          <h3 style={styles.statTitle}>Pending Orders</h3>
          <p style={styles.statValue}>
            {loading ? "..." : stats.pendingOrders}
          </p>
        </div>
      </div>

      <div style={styles.grid}>
        <button style={styles.button} onClick={() => navigate("/admin/add-product")}>
          Add Product
        </button>

        <button style={styles.button} onClick={() => navigate("/admin/manage-products")}>
          Manage Products
        </button>

        <button style={styles.button} onClick={() => navigate("/admin/orders")}>
          View Orders
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100%",
  },
  headerRow: {
    marginBottom: 28,
  },
  title: {
    margin: 0,
    fontSize: 36,
    fontFamily: "Playfair Display, serif",
    color: "#1f1a17",
  },
  subtitle: {
    marginTop: 8,
    color: "#6d655d",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
    marginBottom: 30,
  },
  statCard: {
    background: "#fff",
    padding: 22,
    borderRadius: 18,
    boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
  },
  statTitle: {
    margin: 0,
    fontSize: 16,
    color: "#6d655d",
  },
  statValue: {
    margin: "12px 0 0",
    fontSize: 32,
    fontWeight: 700,
    color: "#1f1a17",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
  },
  button: {
    padding: 18,
    border: "none",
    borderRadius: 14,
    background: "#1f1a17",
    color: "#fff",
    fontWeight: 600,
    cursor: "pointer",
  },
};