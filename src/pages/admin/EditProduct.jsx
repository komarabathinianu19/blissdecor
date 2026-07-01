// import { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";

// export default function EditProduct() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: "",
//     category: "home-decors",
//     price: "",
//     imageUrl: "",
//     deliveryTime: "",
//     description: "",
//     stock: "",
//   });

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   const API_BASE_URL = "http://localhost:8084";

//   const categories = [
//     "home-decors",
//     "wall-decor",
//     "scented-candles",
//     "vases",
//     "mirrors",
//     "clocks",
//   ];

//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch(`${API_BASE_URL}/api/products/${id}`);
//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error("Failed to fetch product");
//         }

//         setFormData({
//           name: data.name || "",
//           category: data.category || "home-decors",
//           price: data.price || "",
//           imageUrl: data.imageUrl || "",
//           deliveryTime: data.deliveryTime || "",
//           description: data.description || "",
//           stock: data.stock || "",
//         });
//       } catch (error) {
//         console.error("Fetch product error:", error);
//         alert("Failed to load product");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProduct();
//   }, [id]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();

//     try {
//       setSaving(true);

//       const payload = {
//         name: formData.name,
//         category: formData.category,
//         price: Number(formData.price),
//         imageUrl: formData.imageUrl,
//         deliveryTime: formData.deliveryTime,
//         description: formData.description,
//         stock: Number(formData.stock),
//       };

//       const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       const contentType = response.headers.get("content-type");
//       let data;

//       if (contentType && contentType.includes("application/json")) {
//         data = await response.json();
//       } else {
//         data = await response.text();
//       }

//       if (!response.ok) {
//         throw new Error(typeof data === "string" ? data : "Failed to update product");
//       }

//       alert("Product updated successfully");
//       navigate("/admin/manage-products");
//     } catch (error) {
//       console.error("Update product error:", error);
//       alert(error.message || "Failed to update product");
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return <div style={styles.loading}>Loading product...</div>;
//   }

//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>
//         <h2 style={styles.title}>Edit Product</h2>
//         <p style={styles.subtitle}>Update product details</p>

//         <form onSubmit={handleUpdate} style={styles.form}>
//           <input
//             name="name"
//             placeholder="Product Name"
//             value={formData.name}
//             onChange={handleChange}
//             style={styles.input}
//           />

//           <select
//             name="category"
//             value={formData.category}
//             onChange={handleChange}
//             style={styles.input}
//           >
//             {categories.map((cat) => (
//               <option key={cat} value={cat}>
//                 {cat}
//               </option>
//             ))}
//           </select>

//           <input
//             name="price"
//             type="number"
//             placeholder="Price"
//             value={formData.price}
//             onChange={handleChange}
//             style={styles.input}
//           />

//           <input
//             name="imageUrl"
//             placeholder="Image URL"
//             value={formData.imageUrl}
//             onChange={handleChange}
//             style={styles.input}
//           />

//           <input
//             name="deliveryTime"
//             placeholder="Delivery Time"
//             value={formData.deliveryTime}
//             onChange={handleChange}
//             style={styles.input}
//           />

//           <textarea
//             name="description"
//             placeholder="Description"
//             value={formData.description}
//             onChange={handleChange}
//             style={styles.textarea}
//           />

//           <input
//             name="stock"
//             type="number"
//             placeholder="Stock"
//             value={formData.stock}
//             onChange={handleChange}
//             style={styles.input}
//           />

//           <button type="submit" style={styles.button} disabled={saving}>
//             {saving ? "Updating..." : "Update Product"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// const styles = {
//   page: {
//     minHeight: "100vh",
//     background: "#f6f1eb",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: "30px 20px",
//   },
//   loading: {
//     minHeight: "100vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center",
//     fontSize: "18px",
//     background: "#f6f1eb",
//   },
//   card: {
//     width: "100%",
//     maxWidth: "600px",
//     background: "#fff",
//     padding: "32px",
//     borderRadius: "22px",
//     boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
//   },
//   title: {
//     margin: 0,
//     fontSize: "30px",
//     fontFamily: "Playfair Display, serif",
//     color: "#1f1a17",
//   },
//   subtitle: {
//     marginTop: "8px",
//     marginBottom: "24px",
//     color: "#6d655d",
//   },
//   form: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "14px",
//   },
//   input: {
//     padding: "14px",
//     borderRadius: "12px",
//     border: "1px solid #d8d3cc",
//     fontSize: "15px",
//     outline: "none",
//   },
//   textarea: {
//     minHeight: "120px",
//     padding: "14px",
//     borderRadius: "12px",
//     border: "1px solid #d8d3cc",
//     fontSize: "15px",
//     outline: "none",
//     resize: "vertical",
//   },
//   button: {
//     marginTop: "10px",
//     padding: "14px",
//     border: "none",
//     borderRadius: "12px",
//     background: "#1f1a17",
//     color: "#fff",
//     fontSize: "16px",
//     fontWeight: "600",
//     cursor: "pointer",
//   },
// };  


























import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "home-decors",
    price: "",
    imageUrl: "",
    deliveryTime: "",
    description: "",
    stock: "",
  });

  const [previewImage, setPreviewImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const API_BASE_URL = "http://localhost:8084";

  const categories = [
    "home-decors",
    "wall-decor",
    "scented-candles",
    "vases",
    "mirrors",
    "clocks",
  ];

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/api/products/${id}`);
        const data = await response.json();

        if (!response.ok) throw new Error("Failed to fetch product");

        setFormData({
          name: data.name || "",
          category: data.category || "home-decors",
          price: data.price || "",
          imageUrl: data.imageUrl || "",
          deliveryTime: data.deliveryTime || "",
          description: data.description || "",
          stock: data.stock || "",
        });

        setPreviewImage(data.imageUrl || "");
      } catch (error) {
        console.error(error);
        alert("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Image Picker
  const handleImagePick = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Select valid image file");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData((prev) => ({
        ...prev,
        imageUrl: reader.result,
      }));
      setPreviewImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const payload = {
        name: formData.name,
        category: formData.category,
        price: Number(formData.price),
        imageUrl: formData.imageUrl,
        deliveryTime: formData.deliveryTime,
        description: formData.description,
        stock: Number(formData.stock),
      };

      const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error("Update failed");
      }

      alert("Product updated successfully");
      navigate("/admin/manage-products");
    } catch (error) {
      console.error(error);
      alert("Failed to update product");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading product...</div>;
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Edit Product</h2>

        <form onSubmit={handleUpdate} style={styles.form}>
          <input name="name" value={formData.name} onChange={handleChange} style={styles.input} />

          <select name="category" value={formData.category} onChange={handleChange} style={styles.input}>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>

          <input name="price" type="number" value={formData.price} onChange={handleChange} style={styles.input} />

          {/* 🔥 Image Picker */}
          <input type="file" accept="image/*" onChange={handleImagePick} style={styles.input} />

          {/* Preview */}
          {previewImage && (
            <img src={previewImage} alt="preview" style={styles.preview} />
          )}

          <input name="deliveryTime" value={formData.deliveryTime} onChange={handleChange} style={styles.input} />

          <textarea name="description" value={formData.description} onChange={handleChange} style={styles.textarea} />

          <input name="stock" type="number" value={formData.stock} onChange={handleChange} style={styles.input} />

          <button type="submit" style={styles.button}>
            {saving ? "Updating..." : "Update Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f6f1eb",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "#fff",
    padding: 30,
    borderRadius: 20,
    width: 500,
  },
  input: {
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
    border: "1px solid #ccc",
  },
  textarea: {
    padding: 12,
    minHeight: 100,
    borderRadius: 10,
    border: "1px solid #ccc",
  },
  button: {
    padding: 14,
    background: "#1f1a17",
    color: "#fff",
    border: "none",
    borderRadius: 10,
  },
  preview: {
    width: 120,
    height: 120,
    objectFit: "cover",
    borderRadius: 10,
    marginBottom: 10,
  },
};