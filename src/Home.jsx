// import React from "react";
// import { Link } from "react-router-dom";

// export default function Home() {
//   return (
//     <>
//       <GlobalStyles />
//       <Hero />
//       <Categories />
//       <BestSellers />
//       <QuoteBanner />
//       <WhyBliss />
//       <Gallery />
//       <Footer />



// </>
//   );
// }

// /* ---------------- GLOBAL STYLES ---------------- */
// function GlobalStyles() {
//   return (
//     <style>{`
//       * {
//         margin: 0;
//         padding: 0;
//         box-sizing: border-box;
//         font-family: 'Poppins', sans-serif;
//       }

//       body {
//         background: #f6f1eb;
//         color: #2e2e2e;
//       }

//       section {
//         padding: 60px 6%;
//       }

//       /* ---------- SECTION HEADING BOX ---------- */
//     .section-heading {
//     background: #ffffff;
//     padding: 16px 34px;
//     border-radius: 30px;
//     box-shadow: 0 10px 25px rgba(0,0,0,0.08);
//     display: block;      
//     width: fit-content;  
//     margin: 0 auto 40px; 
//     text-align: center;  
// }


//       .section-heading h2 {
//         font-size: 28px;
//         font-weight: 500;
//         text-align: center;
//       }

//       @media (max-width: 600px) {
//         .section-heading h2 {
//           font-size: 22px;
//         }
//       }

//       /* ---------- HERO ---------- */
//       .hero {
//         height: 90vh;
//         background: linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)),
//           url("https://images.unsplash.com/photo-1615874959474-d609969a20ed")
//           center/cover;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         text-align: center;
//         color: #fff;
//       }

//       .hero h1 {
//         font-family: 'Playfair Display', serif;
//         font-size: 60px;
//         margin-bottom: 15px;
//       }

//       .btn {
//         display: inline-block;
//         margin-top: 20px;
//         text-decoration: none;
//       }

//       /* ---------- GRID ---------- */
//       .grid {
//         display: grid;
//         gap: 30px;
//       }

//       .categories,
//       .products {
//         grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
//       }

//       /* ---------- CARD ---------- */
//       .card {
//         background: #fff;
//         border-radius: 22px;
//         overflow: hidden;
//         box-shadow: 0 10px 30px rgba(0,0,0,0.08);
//         text-align: center;
//         padding-bottom: 18px;
//         color: inherit;
//         text-decoration: none;
//         transition: transform 0.3s ease, box-shadow 0.3s ease;
//       }

//       .card:hover {
//         transform: translateY(-6px);
//         box-shadow: 0 15px 40px rgba(0,0,0,0.12);
//       }

//       .img-box {
//         width: 100%;
//         height: 350px;
//         overflow: hidden;
//       }

//       .img-box img {
//         width: 100%;
//         height: 100%;
//         object-fit: cover;
//       }

//       /* ---------- QUOTE ---------- */
//       .quote {
//         background: #d6cfc7;
//         text-align: center;
//         padding: 80px 20px;
//         font-family: 'Playfair Display', serif;
//         font-size: 32px;
//       }

//       /* ---------- WHY ---------- */
//       .why {
//         grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
//         text-align: center;
//       }

//       .why div {
//         background: #fff;
//         padding: 30px;
//         border-radius: 20px;
//         box-shadow: 0 10px 30px rgba(0,0,0,0.08);
//       }

//       /* ---------- GALLERY ---------- */
//       .gallery {
//         grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
//       }

//       .gallery img {
//         height: 200px;
//         object-fit: cover;
//         border-radius: 15px;
//       }

//       /* ---------- FOOTER ---------- */
//       footer {
//         background: #2e2e2e;
//         color: #fff;
//         text-align: center;
//         padding: 40px 20px;
//       }
//     `}</style>
//   );
// }

// /* ---------------- HERO ---------------- */
// function Hero() {
//   return (
//     <div className="hero">
//       <div>
//         <h1>Bliss Decor</h1>
//         <p>Create Calm. Live Beautifully.</p>
//         <Link to="/category/home-decors" className="btn">Shop Now</Link>
//       </div>
//     </div>
//   );
// }

// /* ---------------- CATEGORIES ---------------- */
// function Categories() {
//   const categories = [
//     { name: "Wall Decor", slug: "wall-decor", img: "/assets/wd1.jpg" },
//     { name: "Scented Candles", slug: "scented-candles", img: "/assets/c1.jpg" },
//     { name: "Vases", slug: "vases", img: "/assets/v1.png" },
//     { name: "Mirrors", slug: "mirrors", img: "/assets/m2.jpg" },
//     { name: "Clocks", slug: "clocks", img: "/assets/w3.jpg" }
//   ];

//   return (
//     <section>
//       <div className="section-heading">
//         <h2>Shop by Category</h2>
//       </div>

//       <div className="grid categories">
//         {categories.map((item, i) => (
//           <Link key={i} to={`/category/${item.slug}`} className="card">
//             <div className="img-box">
//               <img src={item.img} alt={item.name} />
//             </div>
//             <h3>{item.name}</h3>
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// }

// /* ---------------- BEST SELLERS ---------------- */
// function BestSellers() {
//   const products = [
//     { id: 5, name: "Leaf Wall Lamp", price: "2699", img: "/assets/wd5.jpg" },
//     { id: 26, name: "Modern Curve Ceramic Vase", price: 899, img: "/assets/v4.jpg" },
//     { id: 34, name: "Mirror", price: 259, img: "/assets/m4.jpg" },
//     { id: 46, name: "Scented Candle", price: 199, img: "/assets/i4.jpg" }
//   ];

//   return (
//     <section>
//       <div className="section-heading">
//         <h2>Recent Best Sellers</h2>
//       </div>

//       <div className="grid products">
//         {products.map(item => (
//           <Link key={item.id} to={`/product/${item.id}`} className="card">
//             <div className="img-box">
//               <img src={item.img} alt={item.name} />
//             </div>
//             <h4>{item.name}</h4>
//             <p>{item.price}</p>
//           </Link>
//         ))}
//       </div>
//     </section>
//   );
// }

// /* ---------------- QUOTE ---------------- */
// function QuoteBanner() {
//   return <div className="quote">“A home should tell the story of who you are.”</div>;
// }

// /* ---------------- WHY ---------------- */
// function WhyBliss() {
//   return (
//     <section>
//       <div className="section-heading">
//         <h2>Why Bliss Decor</h2>
//       </div>

//       <div className="grid why">
//         <div>Handpicked Designs</div>
//         <div>Premium Quality</div>
//         <div>Safe Delivery</div>
//       </div>
//     </section>
//   );
// }

// /* ---------------- GALLERY ---------------- */
// function Gallery() {
//   const images = [
//     "/assets/bl4.jpg",
//     "/assets/i2.jpg",
//     "/assets/d1.jpg",
//     "/assets/bl1.jpg",
//     "/assets/bl6.jpg",
//     "/assets/d2.jpg"
//   ];

//   return (
//     <section>
//       <div className="section-heading">
//         <h2>Decor Inspiration</h2>
//       </div>

//       <div className="grid gallery">
//         {images.map((img, i) => (
//           <img key={i} src={img} alt="Bliss Decor" />
//         ))}
//       </div>
//     </section>
//   );
// }

// /* ---------------- FOOTER ---------------- */
// function Footer() {
//   return <footer>© 2025 Bliss Decor · Designed with calm</footer>;
// }
 















import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <GlobalStyles />
      <Hero />
      <Categories />
      <BestSellers />
      <QuoteBanner />
      <WhyBliss />
      <Gallery />
      <Footer />
    </>
  );
}

function GlobalStyles() {
  return (
    <style>{`
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: 'Poppins', sans-serif;
      }

      body {
        background: #f6f1eb;
        color: #2e2e2e;
      }

      section {
        padding: 60px 6%;
      }

      .section-heading {
        background: #ffffff;
        padding: 16px 34px;
        border-radius: 30px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.08);
        display: block;
        width: fit-content;
        margin: 0 auto 40px;
        text-align: center;
      }

      .section-heading h2 {
        font-size: 28px;
        font-weight: 500;
        text-align: center;
      }

      @media (max-width: 600px) {
        .section-heading h2 {
          font-size: 22px;
        }
      }

      .hero {
        height: 90vh;
        background: linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)),
          url("https://images.unsplash.com/photo-1615874959474-d609969a20ed")
          center/cover;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        color: #fff;
      }

      .hero h1 {
        font-family: 'Playfair Display', serif;
        font-size: 60px;
        margin-bottom: 15px;
      }

      .btn {
        display: inline-block;
        margin-top: 20px;
        text-decoration: none;
        background: #c7a17a;
        color: #fff;
        padding: 12px 26px;
        border-radius: 10px;
      }

      .grid {
        display: grid;
        gap: 30px;
      }

      .categories,
      .products {
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      }

      .card {
        background: #fff;
        border-radius: 22px;
        overflow: hidden;
        box-shadow: 0 10px 30px rgba(0,0,0,0.08);
        text-align: center;
        padding-bottom: 18px;
        color: inherit;
        text-decoration: none;
        transition: transform 0.3s ease, box-shadow 0.3s ease;
      }

      .card:hover {
        transform: translateY(-6px);
        box-shadow: 0 15px 40px rgba(0,0,0,0.12);
      }

      .img-box {
        width: 100%;
        height: 350px;
        overflow: hidden;
        background: #f2f2f2;
      }

      .img-box img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .quote {
        background: #d6cfc7;
        text-align: center;
        padding: 80px 20px;
        font-family: 'Playfair Display', serif;
        font-size: 32px;
      }

      .why {
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        text-align: center;
      }

      .why div {
        background: #fff;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.08);
      }

      .gallery {
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      }

      .gallery img {
        height: 200px;
        object-fit: cover;
        border-radius: 15px;
      }

      footer {
        background: #2e2e2e;
        color: #fff;
        text-align: center;
        padding: 40px 20px;
      }

      .loading-text,
      .empty-text {
        text-align: center;
        font-size: 18px;
        color: #666;
        margin-top: 10px;
      }
    `}</style>
  );
}

function Hero() {
  return (
    <div className="hero">
      <div>
        <h1>Bliss Decor</h1>
        <p>Create Calm. Live Beautifully.</p>
        <Link to="/shop" className="btn">Shop Now</Link>
      </div>
    </div>
  );
}

function Categories() {
  const categories = [
    { name: "Wall Decor", slug: "wall-decor", img: "/assets/wd1.jpg" },
    { name: "Scented Candles", slug: "scented-candles", img: "/assets/c1.jpg" },
    { name: "Vases", slug: "vases", img: "/assets/v1.png" },
    { name: "Mirrors", slug: "mirrors", img: "/assets/m2.jpg" },
    { name: "Clocks", slug: "clocks", img: "/assets/w3.jpg" }
  ];

  return (
    <section>
      <div className="section-heading">
        <h2>Shop by Category</h2>
      </div>

      <div className="grid categories">
        {categories.map((item, i) => (
          <Link key={i} to={`/category/${item.slug}`} className="card">
            <div className="img-box">
              <img src={item.img} alt={item.name} />
            </div>
            <h3>{item.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

function BestSellers() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_BASE_URL = "http://localhost:8084";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${API_BASE_URL}/api/products`);

        const contentType = res.headers.get("content-type");
        let data;

        if (contentType && contentType.includes("application/json")) {
          data = await res.json();
        } else {
          data = [];
        }

        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }

        setProducts((data || []).slice(0, 4));
      } catch (error) {
        console.error("Home products fetch error:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section>
      <div className="section-heading">
        <h2>Recent Best Sellers</h2>
      </div>

      {loading ? (
        <p className="loading-text">Loading products...</p>
      ) : products.length === 0 ? (
        <p className="empty-text">No products available.</p>
      ) : (
        <div className="grid products">
          {products.map((item) => (
            <Link key={item.id} to={`/product/${item.id}`} className="card">
              <div className="img-box">
                <img src={item.imageUrl} alt={item.name} />
              </div>
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

function QuoteBanner() {
  return <div className="quote">“A home should tell the story of who you are.”</div>;
}

function WhyBliss() {
  return (
    <section>
      <div className="section-heading">
        <h2>Why Bliss Decor</h2>
      </div>

      <div className="grid why">
        <div>Handpicked Designs</div>
        <div>Premium Quality</div>
        <div>Safe Delivery</div>
      </div>
    </section>
  );
}

function Gallery() {
  const images = [
    "/assets/bl4.jpg",
    "/assets/i2.jpg",
    "/assets/d1.jpg",
    "/assets/bl1.jpg",
    "/assets/bl6.jpg",
    "/assets/d2.jpg"
  ];

  return (
    <section>
      <div className="section-heading">
        <h2>Decor Inspiration</h2>
      </div>

      <div className="grid gallery">
        {images.map((img, i) => (
          <img key={i} src={img} alt="Bliss Decor" />
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return <footer>© 2025 Bliss Decor · Designed with calm</footer>;
}