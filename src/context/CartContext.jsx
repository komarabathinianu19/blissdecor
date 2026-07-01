
// import { createContext, useContext, useEffect, useState } from "react";

// const CartContext = createContext();

// const API_BASE_URL = "http://localhost:8081";

// export function CartProvider({ children }) {
//   const [cart, setCart] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const getCurrentUserEmail = () => {
//     return localStorage.getItem("userEmail") || "";
//   };

//   const fetchCart = async () => {
//     const email = getCurrentUserEmail();

//     if (!email) {
//       setCart([]);
//       return;
//     }

//     try {
//       setLoading(true);
//       const res = await fetch(`${API_BASE_URL}/api/cart/${encodeURIComponent(email)}`);
//       const data = await res.json();

//       if (res.ok) {
//         const mapped = data.map((item) => ({
//           id: item.productId,
//           cartItemId: item.id,
//           name: item.productName,
//           category: item.category,
//           price: Number(item.price),
//           quantity: Number(item.quantity),
//           image: item.productImage || "",
//           userEmail: item.userEmail,
//         }));
//         setCart(mapped);
//       } else {
//         setCart([]);
//       }
//     } catch (error) {
//       console.error("Fetch cart error:", error);
//       setCart([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchCart();
//   }, []);

//   const addToCart = async (product) => {
//     const email = getCurrentUserEmail();

//     if (!email) {
//       alert("Please login first.");
//       return;
//     }

//     const payload = {
//       userEmail: email,
//       productId: product.id,
//       productName: product.name,
//       category: product.category || "",
//       price: Number(product.price),
//       quantity: 1,
//       productImage: product.image || "",
//     };

//     try {
//       const res = await fetch(`${API_BASE_URL}/api/cart/add`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) {
//         const err = await res.text();
//         throw new Error(err || "Failed to add to cart");
//       }

//       await fetchCart();
//       alert("Added to cart");
//     } catch (error) {
//       console.error("Add to cart error:", error);
//       alert("Failed to add to cart");
//     }
//   };

//   const removeFromCart = async (cartItemId) => {
//     try {
//       const res = await fetch(`${API_BASE_URL}/api/cart/remove/${cartItemId}`, {
//         method: "DELETE",
//       });

//       if (!res.ok) {
//         const err = await res.text();
//         throw new Error(err || "Failed to remove item");
//       }

//       await fetchCart();
//     } catch (error) {
//       console.error("Remove cart item error:", error);
//       alert("Failed to remove item");
//     }
//   };

//   const clearCart = async () => {
//     const email = getCurrentUserEmail();

//     if (!email) {
//       setCart([]);
//       return;
//     }

//     try {
//       const res = await fetch(`${API_BASE_URL}/api/cart/clear/${encodeURIComponent(email)}`, {
//         method: "DELETE",
//       });

//       if (!res.ok) {
//         const err = await res.text();
//         throw new Error(err || "Failed to clear cart");
//       }

//       setCart([]);
//     } catch (error) {
//       console.error("Clear cart error:", error);
//       alert("Failed to clear cart");
//     }
//   };

//   const refreshCart = async () => {
//     await fetchCart();
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         cart,
//         loading,
//         addToCart,
//         removeFromCart,
//         clearCart,
//         refreshCart,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }

// export function useCart() {
//   return useContext(CartContext);
// }  
























import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

const API_BASE_URL = "http://localhost:8084";

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  const getCurrentUserEmail = () => {
    return localStorage.getItem("userEmail") || "";
  };

  const isProfileComplete = (profile) => {
    return (
      profile &&
      profile.fullName &&
      profile.fullName.trim() !== "" &&
      profile.email &&
      profile.email.trim() !== "" &&
      profile.phone &&
      profile.phone.trim() !== "" &&
      profile.address &&
      profile.address.trim() !== ""
    );
  };

  const fetchCart = async () => {
    const email = getCurrentUserEmail();

    if (!email) {
      setCart([]);
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(
        `${API_BASE_URL}/api/cart/${encodeURIComponent(email)}`
      );
      const data = await res.json();

      if (res.ok) {
        const mapped = data.map((item) => ({
          id: item.productId,
          cartItemId: item.id,
          name: item.productName,
          category: item.category,
          price: Number(item.price),
          quantity: Number(item.quantity),
          image: item.productImage || "",
          userEmail: item.userEmail,
        }));
        setCart(mapped);
      } else {
        setCart([]);
      }
    } catch (error) {
      console.error("Fetch cart error:", error);
      setCart([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (product, quantity = 1, navigate = null) => {
    const email = getCurrentUserEmail();

    if (!email) {
      alert("Please enter your profile email first.");
      if (navigate) navigate("/profile");
      return { success: false };
    }

    try {
      const profileRes = await fetch(
        `${API_BASE_URL}/api/profile/${encodeURIComponent(email)}`
      );

      if (!profileRes.ok) {
        localStorage.setItem(
          "pendingCartItem",
          JSON.stringify({
            product,
            quantity,
          })
        );
        alert("Please complete your profile first.");
        if (navigate) navigate("/profile");
        return { success: false };
      }

      const profileData = await profileRes.json();

      if (!isProfileComplete(profileData)) {
        localStorage.setItem(
          "pendingCartItem",
          JSON.stringify({
            product,
            quantity,
          })
        );
        alert("Please complete your profile first.");
        if (navigate) navigate("/profile");
        return { success: false };
      }

      const payload = {
        userEmail: email,
        productId: product.id,
        productName: product.name,
        category: product.category || "",
        price: Number(product.price),
        quantity: Number(quantity),
        productImage: product.image || "",
      };

      const res = await fetch(`${API_BASE_URL}/api/cart/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.text();
        throw new Error(err || "Failed to add to cart");
      }

      await fetchCart();
      alert("Added to cart");
      return { success: true };
    } catch (error) {
  console.error("Add to cart error:", error);
  alert(error.message || "Failed to add to cart");
  return { success: false };
}
  };

  const removeFromCart = async (cartItemId) => {
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/cart/remove/${cartItemId}`,
        {
          method: "DELETE",
        }
      );

      if (!res.ok) {
        const err = await res.text();
        throw new Error(err || "Failed to remove item");
      }

      await fetchCart();
    } catch (error) {
      console.error("Remove cart item error:", error);
      alert("Failed to remove item");
    }
  };

  const clearCart = async () => {
    const email = getCurrentUserEmail();

    if (!email) {
      setCart([]);
      return;
    }

    try {
      const res = await fetch(
        `${API_BASE_URL}/api/cart/clear/${encodeURIComponent(email)}`,
        {
          method: "DELETE",
        }
      );

      if (!res.ok) {
        const err = await res.text();
        throw new Error(err || "Failed to clear cart");
      }

      setCart([]);
    } catch (error) {
      console.error("Clear cart error:", error);
      alert("Failed to clear cart");
    }
  };

  const refreshCart = async () => {
    await fetchCart();
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        removeFromCart,
        clearCart,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}