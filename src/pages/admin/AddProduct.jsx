// import { useState } from "react";
// import { useNavigate } from "react-router-dom";

// export default function AddProduct() {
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

//   const [loading, setLoading] = useState(false);

//   const API_BASE_URL = "http://localhost:8084";

//   const categories = [
//     "home-decors",
//     "wall-decor",
//     "scented-candles",
//     "vases",
//     "mirrors",
//     "clocks",
//   ];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (
//       !formData.name ||
//       !formData.category ||
//       !formData.price ||
//       !formData.imageUrl ||
//       !formData.deliveryTime ||
//       !formData.description ||
//       !formData.stock
//     ) {
//       alert("Please fill all fields");
//       return;
//     }

//     try {
//       setLoading(true);

//       const payload = {
//         name: formData.name,
//         category: formData.category,
//         price: Number(formData.price),
//         imageUrl: formData.imageUrl,
//         deliveryTime: formData.deliveryTime,
//         description: formData.description,
//         stock: Number(formData.stock),
//       };

//       const response = await fetch(`${API_BASE_URL}/api/products`, {
//         method: "POST",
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
//         throw new Error(typeof data === "string" ? data : "Failed to add product");
//       }

//       alert("Product added successfully");
//       navigate("/admin/manage-products");
//     } catch (error) {
//       console.error("Add product error:", error);
//       alert(error.message || "Failed to add product");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div style={styles.page}>
//       <div style={styles.card}>
//         <h2 style={styles.title}>Add New Product</h2>
//         <p style={styles.subtitle}>Upload a new Bliss Decor product</p>

//         <form onSubmit={handleSubmit} style={styles.form}>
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
//             placeholder="Image URL or /assets/filename.jpg"
//             value={formData.imageUrl}
//             onChange={handleChange}
//             style={styles.input}
//           />

//           <input
//             name="deliveryTime"
//             placeholder="Delivery Time (e.g. 4-6 days)"
//             value={formData.deliveryTime}
//             onChange={handleChange}
//             style={styles.input}
//           />

//           <textarea
//             name="description"
//             placeholder="Product Description"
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

//           <button type="submit" style={styles.button} disabled={loading}>
//             {loading ? "Saving..." : "Add Product"}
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








import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const navigate = useNavigate();
  const API_BASE_URL = "http://localhost:8084";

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
  const [loading, setLoading] = useState(false);

  const categories = [
    "home-decors",
    "wall-decor",
    "scented-candles",
    "vases",
    "mirrors",
    "clocks",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImagePick = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }

    const reader = new FileReader();

    reader.onloadend = () => {
      const base64Image = reader.result;

      setFormData((prev) => ({
        ...prev,
        imageUrl: base64Image,
      }));

      setPreviewImage(base64Image);
    };

    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter product name.");
      return;
    }

    if (!formData.category.trim()) {
      alert("Please select category.");
      return;
    }

    if (!formData.price || Number(formData.price) <= 0) {
      alert("Please enter valid price.");
      return;
    }

    if (!formData.imageUrl) {
      alert("Please upload product image.");
      return;
    }

    if (!formData.deliveryTime.trim()) {
      alert("Please enter delivery time.");
      return;
    }

    if (!formData.description.trim()) {
      alert("Please enter product description.");
      return;
    }

    if (formData.stock === "" || Number(formData.stock) < 0) {
      alert("Please enter valid stock.");
      return;
    }

    const payload = {
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      imageUrl: formData.imageUrl,
      deliveryTime: formData.deliveryTime,
      description: formData.description,
      stock: Number(formData.stock),
    };

    try {
      setLoading(true);

      const res = await fetch(`${API_BASE_URL}/api/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const contentType = res.headers.get("content-type") || "";
      const data = contentType.includes("application/json")
        ? await res.json()
        : await res.text();

      if (!res.ok) {
        throw new Error(typeof data === "string" ? data : "Failed to add product");
      }

      alert("Product added successfully");

      setFormData({
        name: "",
        category: "home-decors",
        price: "",
        imageUrl: "",
        deliveryTime: "",
        description: "",
        stock: "",
      });
      setPreviewImage("");

      navigate("/admin/manage-products");
    } catch (error) {
      console.error("Add product error:", error);
      alert(error.message || "Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Add New Product</h1>
        <p style={styles.subtitle}>Upload a new Bliss Decor product</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={formData.name}
            onChange={handleChange}
            style={styles.input}
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            style={styles.input}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            style={styles.input}
          />

          <div style={styles.uploadBox}>
            <label style={styles.uploadLabel}>Upload Product Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImagePick}
              style={styles.fileInput}
            />
          </div>

          {previewImage && (
            <div style={styles.previewWrapper}>
              <img
                src={previewImage}
                alt="Preview"
                style={styles.previewImage}
              />
            </div>
          )}

          <input
            type="text"
            name="deliveryTime"
            placeholder="Delivery Time (e.g. 4-6 days)"
            value={formData.deliveryTime}
            onChange={handleChange}
            style={styles.input}
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={formData.description}
            onChange={handleChange}
            style={styles.textarea}
          />

          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
            style={styles.input}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Adding..." : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "30px",
  },
  card: {
    width: "100%",
    maxWidth: "720px",
    background: "#fff",
    borderRadius: "24px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    padding: "34px",
  },
  title: {
    margin: 0,
    fontSize: "36px",
    fontFamily: "Playfair Display, serif",
    color: "#1f1a17",
  },
  subtitle: {
    marginTop: "10px",
    marginBottom: "26px",
    color: "#6d655d",
    fontSize: "18px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },
  input: {
    width: "100%",
    padding: "16px",
    borderRadius: "14px",
    border: "1px solid #ddd",
    fontSize: "16px",
    outline: "none",
  },
  textarea: {
    width: "100%",
    minHeight: "150px",
    padding: "16px",
    borderRadius: "14px",
    border: "1px solid #ddd",
    fontSize: "16px",
    outline: "none",
    resize: "vertical",
  },
  uploadBox: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  uploadLabel: {
    fontSize: "16px",
    fontWeight: 600,
    color: "#1f1a17",
  },
  fileInput: {
    padding: "14px",
    borderRadius: "14px",
    border: "1px solid #ddd",
    background: "#fff",
  },
  previewWrapper: {
    width: "180px",
    height: "180px",
    borderRadius: "16px",
    overflow: "hidden",
    border: "1px solid #ddd",
    background: "#f8f8f8",
  },
  previewImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  button: {
    padding: "16px",
    border: "none",
    borderRadius: "14px",
    background: "#1f1a17",
    color: "#fff",
    fontWeight: 700,
    fontSize: "18px",
    cursor: "pointer",
  },
};














