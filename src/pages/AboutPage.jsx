export default function About() {
  return (
    <>
      <AboutStyles />

      {/* Hero */}
      <section className="about-hero">
        <h1>About Bliss Decor</h1>
        <p>Create Calm. Live Beautifully.</p>
      </section>

      {/* Content */}
      <section className="about-content">
        <p>
          Bliss Decor was created with a simple belief — a home should feel
          peaceful, warm, and personal. We curate thoughtfully designed home
          décor pieces that blend elegance with comfort.
          From handcrafted wall décor to soothing scented candles, every product
          is selected with quality, beauty, and durability in mind.
          At Bliss Decor, we don’t just sell décor — we help you create spaces
          where memories are made.
        </p>
      </section>  

      {/* Values */}
      <section className="about-values">
        <div>
          <h3>✨ Handpicked Designs</h3>
          <p>Carefully curated pieces that elevate your space.</p>
        </div>
        <div>
          <h3>🌿 Premium Quality</h3>
          <p>High-quality materials crafted to last.</p>
        </div>
        <div>
          <h3>🚚 Safe Delivery</h3>
          <p>Secure packaging with reliable delivery.</p>
        </div>
      </section>
    </>
  );
}

/* ================= STYLES ================= */

function AboutStyles() {
  return (
    <style>{`
      body {
        background: #f6f1eb;
        color: #2e2e2e;
        font-family: 'Poppins', sans-serif;
      }

      /* HERO */
      .about-hero {
        height: 70vh;
        background: linear-gradient(
            rgba(0,0,0,0.35),
            rgba(0,0,0,0.35)
          ),
          url("/assets/about.jpg")
            center/cover;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        color: #fff;
      }

      .about-hero h1 {
        font-family: 'Playfair Display', serif;
        font-size: 52px;
        margin-bottom: 10px;
      }

      .about-hero p {
        font-size: 18px;
      }

      /* CONTENT */
      .about-content {
        max-width: 900px;
        margin: 60px auto;
        padding: 0 20px;
        text-align: center;
      }

      .about-content p {
        font-size: 18px;
        line-height: 1.8;
        margin-bottom: 25px;
      }

      /* VALUES */
      .about-values {
        max-width: 1100px;
        margin: 60px auto;
        padding: 0 20px;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 30px;
      }

      .about-values div {
        background: #fff;
        padding: 30px;
        border-radius: 22px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0,0,0,0.08);
      }

      .about-values h3 {
        margin-bottom: 10px;
        font-size: 20px;
      }

      /* MOBILE */
      @media (max-width: 768px) {
        .about-hero h1 {
          font-size: 38px;
        }

        .about-content p {
          font-size: 16px;
        }
      }
    `}</style>
  );
}

