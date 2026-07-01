import React from "react";

export default function FloatingWhatsApp() {
  const phoneNumber = "919014047419";
  const message = "Hi Bliss Decor 🌿, I would like to place an order.";

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <>
      <style>{`
        .floating-whatsapp {
          position: fixed;
          bottom: 24px;
          right: 24px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 22px;
          background: #ffffff;
          border: 2px solid #25d366;
          border-radius: 32px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 500;
          color: #25d366;
          box-shadow: 0 10px 30px rgba(0,0,0,0.12);
          animation: pulseGlow 1.8s infinite;
          z-index: 9999;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .floating-whatsapp:hover {
          background: #25d366;
          color: #ffffff;
        }

        .floating-whatsapp:hover svg {
          fill: #ffffff;
        }

        .wa-icon {
          width: 26px;
          height: 26px;
          fill: #25d366;
          transition: fill 0.3s ease;
        }

        @keyframes pulseGlow {
          0% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.6);
          }
          70% {
            box-shadow: 0 0 0 14px rgba(37, 211, 102, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
          }
        }

        /* MOBILE */
        @media (max-width: 600px) {
          .floating-whatsapp {
            bottom: 16px;
            right: 16px;
            padding: 12px 18px;
            font-size: 14px;
          }

          .wa-icon {
            width: 24px;
            height: 24px;
          }
        }
      `}</style>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Order on WhatsApp"
      >
        {/* ACTUAL WHATSAPP SVG ICON */}
        <svg
          className="wa-icon"
          viewBox="0 0 32 32"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M19.11 17.73c-.27-.14-1.61-.79-1.86-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.15-.42-2.19-1.33-.81-.72-1.36-1.61-1.52-1.88-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47-.16-.01-.34-.01-.52-.01-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.3s.98 2.67 1.12 2.86c.14.18 1.93 2.95 4.68 4.13.65.28 1.16.45 1.56.58.65.21 1.24.18 1.71.11.52-.08 1.61-.66 1.84-1.3.23-.64.23-1.19.16-1.3-.07-.11-.25-.18-.52-.32zM16.02 3C9.39 3 4 8.39 4 15.02c0 2.64.86 5.07 2.31 7.03L4 29l7.15-2.26a11.97 11.97 0 0 0 4.87 1.03h.01c6.63 0 12.02-5.39 12.02-12.02C28.05 8.39 22.66 3 16.02 3zm0 21.79h-.01c-1.63 0-3.23-.44-4.62-1.27l-.33-.2-4.24 1.34 1.38-4.13-.22-.34a9.76 9.76 0 0 1-1.5-5.18c0-5.38 4.38-9.76 9.77-9.76 2.61 0 5.07 1.02 6.91 2.86a9.72 9.72 0 0 1 2.86 6.91c0 5.39-4.38 9.77-9.77 9.77z"/>
        </svg>

        <span>Order on WhatsApp</span>
      </a>
    </>
  );
}
