// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";
// import { useState } from "react";
// import { FaSearch } from "react-icons/fa";
// import "./Navbar.css";

// export default function Navbar() {
//   const { cart } = useCart();
//   const [searchTerm, setSearchTerm] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const navigate = useNavigate();

//   const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

//   const categories = [
//     { name: "Home Decors", slug: "home-decors" },
//     { name: "Wall Decor", slug: "wall-decor" },
//     { name: "Scented Candles", slug: "scented-candles" },
//     { name: "Vases", slug: "vases" },
//     { name: "Mirrors", slug: "mirrors" },
//     { name: "Clocks", slug: "clocks" },
//   ];

//   const handleInputChange = (e) => {
//     const value = e.target.value;
//     setSearchTerm(value);
//     if (value.length > 0) {
//       setSuggestions(
//         categories.filter((cat) =>
//           cat.name.toLowerCase().includes(value.toLowerCase())
//         )
//       );
//     } else {
//       setSuggestions([]);
//     }
//   };

//   const handleSelect = (slug) => {
//     navigate(`/category/${slug}`);
//     setSearchTerm("");
//     setSuggestions([]);
//     setMenuOpen(false);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (suggestions.length > 0) {
//       handleSelect(suggestions[0].slug);
//     } else {
//       alert("Category not found!");
//     }
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         {/* Logo */}
//         <Link to="/" className="logo">Bliss Decor</Link>

//         {/* Search bar */}
//         <div className="search-wrapper">
//           <form onSubmit={handleSubmit} className="search-form">
//             <input
//               type="text"
//               placeholder="Search category..."
//               value={searchTerm}
//               onChange={handleInputChange}
//             />
//             <button type="submit"><FaSearch /></button>
//           </form>
//           {suggestions.length > 0 && (
//             <ul className="suggestions-list">
//               {suggestions.map((cat) => (
//                 <li key={cat.slug} onClick={() => handleSelect(cat.slug)}>
//                   {cat.name}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>

//         {/* Hamburger for mobile */}
//         <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
//           ☰
//         </div>

//         {/* Nav links + cart */}
//         <div className={`nav-links ${menuOpen ? "open" : ""}`}>
//           <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
//           <NavLink to="/category/home-decors" onClick={() => setMenuOpen(false)}>Shop</NavLink>
//           <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
//           <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>

//           <NavLink to="/cart" className="cart" onClick={() => setMenuOpen(false)}>
//             🛒{cartCount > 0 && <span className="cart-count">{cartCount}</span>}
//           </NavLink>
//         </div>
//       </div>
//     </nav>
//   );
// }  



















// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";
// import { useState } from "react";
// import { FaSearch, FaUserCircle } from "react-icons/fa";
// import "./Navbar.css";

// export default function Navbar() {
//   const { cart } = useCart();
//   const [searchTerm, setSearchTerm] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const navigate = useNavigate();

//   const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

//   const categories = [
//     { name: "Home Decors", slug: "home-decors" },
//     { name: "Wall Decor", slug: "wall-decor" },
//     { name: "Scented Candles", slug: "scented-candles" },
//     { name: "Vases", slug: "vases" },
//     { name: "Mirrors", slug: "mirrors" },
//     { name: "Clocks", slug: "clocks" },
//   ];

//   const handleInputChange = (e) => {
//     const value = e.target.value;
//     setSearchTerm(value);

//     if (value.length > 0) {
//       setSuggestions(
//         categories.filter((cat) =>
//           cat.name.toLowerCase().includes(value.toLowerCase())
//         )
//       );
//     } else {
//       setSuggestions([]);
//     }
//   };

//   const handleSelect = (slug) => {
//     navigate(`/category/${slug}`);
//     setSearchTerm("");
//     setSuggestions([]);
//     setMenuOpen(false);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (suggestions.length > 0) {
//       handleSelect(suggestions[0].slug);
//     } else {
//       alert("Category not found!");
//     }
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <Link to="/" className="logo">Bliss Decor</Link>

//         <div className="search-wrapper">
//           <form onSubmit={handleSubmit} className="search-form">
//             <input
//               type="text"
//               placeholder="Search category..."
//               value={searchTerm}
//               onChange={handleInputChange}
//             />
//             <button type="submit">
//               <FaSearch />
//             </button>
//           </form>

//           {suggestions.length > 0 && (
//             <ul className="suggestions-list">
//               {suggestions.map((cat) => (
//                 <li key={cat.slug} onClick={() => handleSelect(cat.slug)}>
//                   {cat.name}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>

//         <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
//           ☰
//         </div>

//         <div className={`nav-links ${menuOpen ? "open" : ""}`}>
//           <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
//           <NavLink to="/category/home-decors" onClick={() => setMenuOpen(false)}>Shop</NavLink>
//           <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
//           <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>

//           <NavLink
//             to="/profile"
//             className="profile-link"
//             onClick={() => setMenuOpen(false)}
//           >
//             <FaUserCircle size={22} />
//           </NavLink>

//           <NavLink to="/cart" className="cart" onClick={() => setMenuOpen(false)}>
//             🛒{cartCount > 0 && <span className="cart-count">{cartCount}</span>}
//           </NavLink>
//         </div>
//       </div>
//     </nav>
//   );
// }





















// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";
// import { useState } from "react";
// import { FaSearch, FaUserCircle } from "react-icons/fa";
// import "./Navbar.css";

// export default function Navbar() {
//   const { cart } = useCart();
//   const [searchTerm, setSearchTerm] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const navigate = useNavigate();

//   const cartCount = cart.reduce((sum, item) => sum + Number(item.quantity), 0);

//   const categories = [
//     { name: "Home Decors", slug: "home-decors" },
//     { name: "Wall Decor", slug: "wall-decor" },
//     { name: "Scented Candles", slug: "scented-candles" },
//     { name: "Vases", slug: "vases" },
//     { name: "Mirrors", slug: "mirrors" },
//     { name: "Clocks", slug: "clocks" },
//   ];

//   const handleInputChange = (e) => {
//     const value = e.target.value;
//     setSearchTerm(value);

//     if (value.length > 0) {
//       setSuggestions(
//         categories.filter((cat) =>
//           cat.name.toLowerCase().includes(value.toLowerCase())
//         )
//       );
//     } else {
//       setSuggestions([]);
//     }
//   };

//   const handleSelect = (slug) => {
//     navigate(`/category/${slug}`);
//     setSearchTerm("");
//     setSuggestions([]);
//     setMenuOpen(false);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (suggestions.length > 0) {
//       handleSelect(suggestions[0].slug);
//     } else {
//       alert("Category not found!");
//     }
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <Link to="/" className="logo">Bliss Decor</Link>

//         <div className="search-wrapper">
//           <form onSubmit={handleSubmit} className="search-form">
//             <input
//               type="text"
//               placeholder="Search category..."
//               value={searchTerm}
//               onChange={handleInputChange}
//             />
//             <button type="submit">
//               <FaSearch />
//             </button>
//           </form>

//           {suggestions.length > 0 && (
//             <ul className="suggestions-list">
//               {suggestions.map((cat) => (
//                 <li key={cat.slug} onClick={() => handleSelect(cat.slug)}>
//                   {cat.name}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>

//         <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
//           ☰
//         </div>

//         <div className={`nav-links ${menuOpen ? "open" : ""}`}>
//           <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
//           <NavLink to="/category/home-decors" onClick={() => setMenuOpen(false)}>Shop</NavLink>
//           <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
//           <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>

//           <NavLink
//             to="/profile"
//             className="profile-link"
//             onClick={() => setMenuOpen(false)}
//           >
//             <FaUserCircle size={22} />
//           </NavLink>

//           <NavLink to="/cart" className="cart" onClick={() => setMenuOpen(false)}>
//             🛒{cartCount > 0 && <span className="cart-count">{cartCount}</span>}
//           </NavLink>
//         </div>
//       </div>
//     </nav>
//   );
// }  

















// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";
// import { useEffect, useState } from "react";
// import { FaSearch, FaUserCircle } from "react-icons/fa";
// import "./Navbar.css";

// export default function Navbar() {
//   const { cart } = useCart();
//   const [searchTerm, setSearchTerm] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [authUser, setAuthUser] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const saved = localStorage.getItem("authUser");
//     if (saved) {
//       setAuthUser(JSON.parse(saved));
//     }
//   }, []);

//   const cartCount = cart.reduce((sum, item) => sum + Number(item.quantity), 0);

// const categories = [
//   { name: "Home Decors", slug: "home-decors" },
//   { name: "Wall Decor", slug: "wall-decor" },
//   { name: "Scented Candles", slug: "scented-candles" },
//   { name: "Vases", slug: "vases" },
//   { name: "Mirrors", slug: "mirrors" },
//   { name: "Clocks", slug: "clocks" },
// ];

//   const handleInputChange = (e) => {
//     const value = e.target.value;
//     setSearchTerm(value);

//     if (value.length > 0) {
//       setSuggestions(
//         categories.filter((cat) =>
//           cat.name.toLowerCase().includes(value.toLowerCase())
//         )
//       );
//     } else {
//       setSuggestions([]);
//     }
//   };

//   const handleSelect = (slug) => {
//     navigate(`/category/${slug}`);
//     setSearchTerm("");
//     setSuggestions([]);
//     setMenuOpen(false);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (suggestions.length > 0) {
//       handleSelect(suggestions[0].slug);
//     } else {
//       alert("Category not found!");
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("authUser");
//     localStorage.removeItem("userEmail");
//     localStorage.removeItem("userProfile");
//     setAuthUser(null);
//     navigate("/profile");
//     window.location.reload();
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <Link to="/" className="logo">Bliss Decor</Link>

//         <div className="search-wrapper">
//           <form onSubmit={handleSubmit} className="search-form">
//             <input
//               type="text"
//               placeholder="Search category..."
//               value={searchTerm}
//               onChange={handleInputChange}
//             />
//             <button type="submit">
//               <FaSearch />
//             </button>
//           </form>

//           {suggestions.length > 0 && (
//             <ul className="suggestions-list">
//               {suggestions.map((cat) => (
//                 <li key={cat.slug} onClick={() => handleSelect(cat.slug)}>
//                   {cat.name}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>

//         <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
//           ☰
//         </div>

//         <div className={`nav-links ${menuOpen ? "open" : ""}`}>
//           <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
//           <NavLink to="/category/home-decors" onClick={() => setMenuOpen(false)}>Shop</NavLink>
//           <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
//           <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>

//           {authUser?.role === "ADMIN" ? (
//             <NavLink to="/admin" onClick={() => setMenuOpen(false)}>Admin</NavLink>
//           ) : (
//             <NavLink
//               to="/profile"
//               className="profile-link"
//               onClick={() => setMenuOpen(false)}
//             >
//               <FaUserCircle size={22} />
//             </NavLink>
//           )}

//           <NavLink to="/cart" className="cart" onClick={() => setMenuOpen(false)}>
//             🛒{cartCount > 0 && <span className="cart-count">{cartCount}</span>}
//           </NavLink>

//           {authUser && (
//             <button
//               onClick={handleLogout}
//               style={{
//                 border: "none",
//                 background: "transparent",
//                 cursor: "pointer",
//                 fontSize: "16px",
//               }}
//             >
//               Logout
//             </button>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }   


















// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";
// import { useEffect, useState } from "react";
// import { FaSearch, FaUserCircle } from "react-icons/fa";
// import "./Navbar.css";

// export default function Navbar() {
//   const { cart } = useCart();
//   const [searchTerm, setSearchTerm] = useState("");
//   const [suggestions, setSuggestions] = useState([]);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [authUser, setAuthUser] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const saved = localStorage.getItem("authUser");
//     if (saved) {
//       setAuthUser(JSON.parse(saved));
//     }
//   }, []);

//   const cartCount = cart.reduce((sum, item) => sum + Number(item.quantity), 0);

//   const categories = [
//     { name: "Home Decors", slug: "home-decors" },
//     { name: "Wall Decor", slug: "wall-decor" },
//     { name: "Scented Candles", slug: "scented-candles" },
//     { name: "Vases", slug: "vases" },
//     { name: "Mirrors", slug: "mirrors" },
//     { name: "Clocks", slug: "clocks" },
//   ];

//   const handleInputChange = (e) => {
//     const value = e.target.value;
//     setSearchTerm(value);

//     if (value.length > 0) {
//       setSuggestions(
//         categories.filter((cat) =>
//           cat.name.toLowerCase().includes(value.toLowerCase())
//         )
//       );
//     } else {
//       setSuggestions([]);
//     }
//   };

//   const handleSelect = (slug) => {
//     navigate(`/category/${slug}`);
//     setSearchTerm("");
//     setSuggestions([]);
//     setMenuOpen(false);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (suggestions.length > 0) {
//       handleSelect(suggestions[0].slug);
//     } else {
//       alert("Category not found!");
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("authUser");
//     localStorage.removeItem("userEmail");
//     localStorage.removeItem("userProfile");
//     navigate("/profile");
//     window.location.reload();
//   };

//   if (authUser?.role === "ADMIN") {
//     return null;
//   }

//   return (
//     <nav className="navbar">
//       <div className="nav-container">
//         <Link to="/" className="logo">Bliss Decor</Link>

//         <div className="search-wrapper">
//           <form onSubmit={handleSubmit} className="search-form">
//             <input
//               type="text"
//               placeholder="Search category..."
//               value={searchTerm}
//               onChange={handleInputChange}
//             />
//             <button type="submit">
//               <FaSearch />
//             </button>
//           </form>

//           {suggestions.length > 0 && (
//             <ul className="suggestions-list">
//               {suggestions.map((cat) => (
//                 <li key={cat.slug} onClick={() => handleSelect(cat.slug)}>
//                   {cat.name}
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>

//         <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
//           ☰
//         </div>

//         <div className={`nav-links ${menuOpen ? "open" : ""}`}>
//           <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
//           <NavLink to="/category/home-decors" onClick={() => setMenuOpen(false)}>Shop</NavLink>
//           <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
//           <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>

//           <NavLink
//             to="/profile"
//             className="profile-link"
//             onClick={() => setMenuOpen(false)}
//           >
//             <FaUserCircle size={22} />
//           </NavLink>

//           <NavLink to="/cart" className="cart" onClick={() => setMenuOpen(false)}>
//             🛒{cartCount > 0 && <span className="cart-count">{cartCount}</span>}
//           </NavLink>

//           {authUser && (
//             <button
//               onClick={handleLogout}
//               style={{
//                 border: "none",
//                 background: "transparent",
//                 cursor: "pointer",
//                 fontSize: "16px",
//               }}
//             >
//               Logout
//             </button>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }  




















import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEffect, useState } from "react";
import { FaSearch, FaUserCircle } from "react-icons/fa";
import "./Navbar.css";

export default function Navbar() {
  const { cart } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [authUser, setAuthUser] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const saved = localStorage.getItem("authUser");
    if (saved) {
      setAuthUser(JSON.parse(saved));
    } else {
      setAuthUser(null);
    }
  }, [location.pathname]);

  const cartCount = cart.reduce((sum, item) => sum + Number(item.quantity), 0);

  const categories = [
    // { name: "Home Decors", slug: "home-decors" },
    { name: "Wall Decor", slug: "wall-decor" },
    { name: "Scented Candles", slug: "scented-candles" },
    { name: "Vases", slug: "vases" },
    { name: "Mirrors", slug: "mirrors" },
    { name: "Clocks", slug: "clocks" },
  ];

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.length > 0) {
      setSuggestions(
        categories.filter((cat) =>
          cat.name.toLowerCase().includes(value.toLowerCase())
        )
      );
    } else {
      setSuggestions([]);
    }
  };

  const handleSelect = (slug) => {
    navigate(`/category/${slug}`);
    setSearchTerm("");
    setSuggestions([]);
    setMenuOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (suggestions.length > 0) {
      handleSelect(suggestions[0].slug);
    } else {
      navigate("/shop");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("authUser");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userProfile");
    localStorage.removeItem("pendingCartItem");
    navigate("/profile");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">Bliss Decor</Link>

        <div className="search-wrapper">
          <form onSubmit={handleSubmit} className="search-form">
            <input
              type="text"
              placeholder="Search category..."
              value={searchTerm}
              onChange={handleInputChange}
            />
            <button type="submit">
              <FaSearch />
            </button>
          </form>

          {suggestions.length > 0 && (
            <ul className="suggestions-list">
              {suggestions.map((cat) => (
                <li key={cat.slug} onClick={() => handleSelect(cat.slug)}>
                  {cat.name}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </div>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/shop" onClick={() => setMenuOpen(false)}>Shop</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>

          <NavLink
            to="/profile"
            className="profile-link"
            onClick={() => setMenuOpen(false)}
          >
            <FaUserCircle size={22} />
          </NavLink>

          <NavLink to="/cart" className="cart" onClick={() => setMenuOpen(false)}>
            🛒{cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </NavLink>

          {authUser && authUser.role !== "ADMIN" && (
            <button
              onClick={handleLogout}
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: 500,
              }}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}