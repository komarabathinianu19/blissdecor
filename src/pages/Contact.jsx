// import { useState } from "react";

// export default function Contact() {
//   return (
//     <>
//       <ContactStyles />
//       <ContactPage />
//     </>
//   );
// }

// function ContactPage() {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const [success, setSuccess] = useState(false);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (!form.name || !form.email || !form.message) {
//       alert("Please fill all fields");
//       return;
//     }

//     setSuccess(true);

//     const mailBody = `
// Name: ${form.name}
// Email: ${form.email}

// Message:
// ${form.message}
//     `;

//     setTimeout(() => {
//       window.location.href = `mailto:anukomarabathini8@gmail.com
//         ?subject=${encodeURIComponent("Contact - Bliss Decor")}
//         &body=${encodeURIComponent(mailBody)}`;
//     }, 1500);
//   };

//   return (
//     <>
//       {/* Hero */}
//       <section className="contact-hero">
//         <h1>Contact Us</h1>
//         <p>We’d love to hear from you</p>
//       </section>

//       {/* Form */}
//       <section className="contact-form-section">
//         {!success ? (
//           <form className="contact-form" onSubmit={handleSubmit}>
//             <input
//               type="text"
//               name="name"
//               placeholder="Your Name"
//               value={form.name}
//               onChange={handleChange}
//             />

//             <input
//               type="email"
//               name="email"
//               placeholder="Your Email"
//               value={form.email}
//               onChange={handleChange}
//             />

//             <textarea
//               name="message"
//               placeholder="Your Message"
//               rows="5"
//               value={form.message}
//               onChange={handleChange}
//             />

//             <button type="submit">Send Message</button>
//           </form>
//         ) : (
//           <div className="success-box">
//             <div className="checkmark">✓</div>
//             <h3>Message Ready!</h3>
//             <p>Your email app will open shortly.</p>
//           </div>
//         )}
//       </section>
//     </>
//   );
// }

// /* ================= STYLES ================= */

// function ContactStyles() {
//   return (
//     <style>{`
//       body {
//         background: #f6f1eb;
//         font-family: 'Poppins', sans-serif;
//       }

//       /* HERO */
//       .contact-hero {
//         height: 18vh;
//         background: linear-gradient(
//             rgba(0,0,0,0.35),
//             rgba(0,0,0,0.35)
//           ),
//           url("/assets/about-hero.jpg") center/cover;
//         display: flex;
//         flex-direction: column;
//         align-items: center;
//         justify-content: center;
//         text-align: center;
//         color: #fff;
//       }
//      .contact-hero h1 {
//      font-family: 'Playfair Display', serif;
//      font-size: 48px;
//      margin-bottom: 6px;   /* ⬅ reduce gap */
//      }

//     .contact-hero p {
//       margin-top: 0;        /* ⬅ remove default gap */
//       font-size: 18px;
//       }


//       /* FORM */
//       .contact-form-section {
//         padding: 60px 20px;
//         display: flex;
//         justify-content: center;
//       }

//       .contact-form {
//         background: #fff;
//         padding: 40px;
//         border-radius: 22px;
//         width: 100%;
//         max-width: 500px;
//         box-shadow: 0 10px 30px rgba(0,0,0,0.08);
//         display: flex;
//         flex-direction: column;
//         gap: 15px;
//         animation: fadeIn 0.6s ease;
//       }

//       .contact-form input,
//       .contact-form textarea {
//         padding: 12px 14px;
//         font-size: 15px;
//         border-radius: 10px;
//         border: 1px solid #ccc;
//         outline: none;
//       }

//       .contact-form button {
//         margin-top: 10px;
//         padding: 12px;
//         font-size: 16px;
//         background: #000;
//         color: #fff;
//         border: none;
//         border-radius: 12px;
//         cursor: pointer;
//       }

//       /* SUCCESS */
//       .success-box {
//         background: #fff;
//         padding: 50px;
//         border-radius: 22px;
//         text-align: center;
//         width: 100%;
//         max-width: 400px;
//         box-shadow: 0 10px 30px rgba(0,0,0,0.08);
//         animation: scaleIn 0.6s ease;
//       }

//       .checkmark {
//         font-size: 60px;
//         color: green;
//         margin-bottom: 10px;
//         animation: pop 0.5s ease;
//       }

//       /* ANIMATIONS */
//       @keyframes fadeIn {
//         from { opacity: 0; transform: translateY(10px); }
//         to { opacity: 1; transform: translateY(0); }
//       }

//       @keyframes scaleIn {
//         from { opacity: 0; transform: scale(0.9); }
//         to { opacity: 1; transform: scale(1); }
//       }

//       @keyframes pop {
//         0% { transform: scale(0); }
//         80% { transform: scale(1.2); }
//         100% { transform: scale(1); }
//       }

//       /* MOBILE */
//       @media (max-width: 768px) {
//         .contact-hero h1 {
//           font-size: 36px;
//         }
//       }
//     `}</style>
//   );
// }



























import { useState } from "react";

export default function Contact() {
  return (
    <>
      <ContactStyles />
      <ContactPage />
    </>
  );
}

function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const API_BASE_URL = "http://localhost:8084";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_BASE_URL}/api/contact/send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const contentType = response.headers.get("content-type");
      let data;

      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      if (!response.ok) {
        throw new Error(typeof data === "string" ? data : "Failed to send message");
      }

      setSuccess(true);
      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact send error:", error);
      alert(error.message || "Failed to send message");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you</p>
      </section>

      <section className="contact-form-section">
        {!success ? (
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={form.message}
              onChange={handleChange}
            />

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        ) : (
          <div className="success-box">
            <div className="checkmark">✓</div>
            <h3>Message Sent!</h3>
            <p>Thank you for contacting Bliss Decor. We’ll get back to you soon.</p>
            <button
              className="back-btn"
              onClick={() => setSuccess(false)}
              type="button"
            >
              Send Another Message
            </button>
          </div>
        )}
      </section>
    </>
  );
}

function ContactStyles() {
  return (
    <style>{`
      body {
        background: #f6f1eb;
        font-family: 'Poppins', sans-serif;
      }

      .contact-hero {
        height: 18vh;
        background: linear-gradient(
            rgba(0,0,0,0.35),
            rgba(0,0,0,0.35)
          ),
          url("/assets/about-hero.jpg") center/cover;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        color: #fff;
      }

      .contact-hero h1 {
        font-family: 'Playfair Display', serif;
        font-size: 48px;
        margin-bottom: 6px;
      }

      .contact-hero p {
        margin-top: 0;
        font-size: 18px;
      }

      .contact-form-section {
        padding: 60px 20px;
        display: flex;
        justify-content: center;
      }

      .contact-form {
        background: #fff;
        padding: 40px;
        border-radius: 22px;
        width: 100%;
        max-width: 500px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.08);
        display: flex;
        flex-direction: column;
        gap: 15px;
        animation: fadeIn 0.6s ease;
      }

      .contact-form input,
      .contact-form textarea {
        padding: 12px 14px;
        font-size: 15px;
        border-radius: 10px;
        border: 1px solid #ccc;
        outline: none;
      }

      .contact-form button,
      .back-btn {
        margin-top: 10px;
        padding: 12px;
        font-size: 16px;
        background: #000;
        color: #fff;
        border: none;
        border-radius: 12px;
        cursor: pointer;
      }

      .contact-form button:disabled {
        opacity: 0.7;
        cursor: not-allowed;
      }

      .success-box {
        background: #fff;
        padding: 50px;
        border-radius: 22px;
        text-align: center;
        width: 100%;
        max-width: 400px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.08);
        animation: scaleIn 0.6s ease;
      }

      .checkmark {
        font-size: 60px;
        color: green;
        margin-bottom: 10px;
        animation: pop 0.5s ease;
      }

      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @keyframes scaleIn {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
      }

      @keyframes pop {
        0% { transform: scale(0); }
        80% { transform: scale(1.2); }
        100% { transform: scale(1); }
      }

      @media (max-width: 768px) {
        .contact-hero h1 {
          font-size: 36px;
        }
      }
    `}</style>
  );
}