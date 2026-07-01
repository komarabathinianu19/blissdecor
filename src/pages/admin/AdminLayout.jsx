import { NavLink, Outlet, useNavigate } from "react-router-dom";

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("authUser");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userProfile");
    navigate("/profile");
    window.location.reload();
  };

  return (
    <div style={styles.wrapper}>
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>Bliss Decor Admin</h2>

        <nav style={styles.nav}>
          <NavLink to="/admin" end style={navLinkStyle}>
            Dashboard
          </NavLink>

          <NavLink to="/admin/add-product" style={navLinkStyle}>
            Add Product
          </NavLink>

          <NavLink to="/admin/manage-products" style={navLinkStyle}>
            Manage Products
          </NavLink>

          <NavLink to="/admin/orders" style={navLinkStyle}>
            Orders
          </NavLink>
        </nav>

        <button style={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </aside>

      <main style={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}

const navLinkStyle = ({ isActive }) => ({
  display: "block",
  padding: "14px 16px",
  borderRadius: "12px",
  textDecoration: "none",
  marginBottom: "10px",
  background: isActive ? "#1f1a17" : "transparent",
  color: isActive ? "#fff" : "#1f1a17",
  fontWeight: 600,
});

const styles = {
  wrapper: {
    minHeight: "100vh",
    display: "flex",
    background: "#f6f1eb",
  },
  sidebar: {
    width: "260px",
    background: "#fff",
    padding: "24px 18px",
    borderRight: "1px solid #e6dfd7",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  logo: {
    margin: 0,
    marginBottom: "30px",
    fontSize: "26px",
    color: "#1f1a17",
    fontFamily: "Playfair Display, serif",
  },
  nav: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: "28px",
  },
  logoutBtn: {
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    background: "#1f1a17",
    color: "#fff",
    cursor: "pointer",
    fontWeight: 600,
  },
};