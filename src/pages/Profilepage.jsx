
// import React, { useRef, useState, useEffect } from "react";
// import { FaUserCircle, FaCamera, FaUpload, FaTimes } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// export default function ProfilePage() {
//   const [profile, setProfile] = useState({
//     fullName: "",
//     email: localStorage.getItem("userEmail") || "",
//     phone: "",
//     gender: "",
//     dob: "",
//     address: "",
//   });

//   const [profileImage, setProfileImage] = useState(null);
//   const [showPhotoOptions, setShowPhotoOptions] = useState(false);
//   const [showCamera, setShowCamera] = useState(false);
//   const [cameraStream, setCameraStream] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const fileInputRef = useRef(null);
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const navigate = useNavigate();

//   const API_BASE_URL = "http://localhost:8084";

//   useEffect(() => {
//     const savedEmail = localStorage.getItem("userEmail");
//     if (savedEmail) {
//       setProfile((prev) => ({
//         ...prev,
//         email: savedEmail,
//       }));
//     }
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setProfile((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleOpenFileUpload = () => {
//     setShowPhotoOptions(false);
//     if (fileInputRef.current) {
//       fileInputRef.current.click();
//     }
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files && e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setProfileImage(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleOpenCamera = async () => {
//     setShowPhotoOptions(false);

//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: true,
//         audio: false,
//       });
//       setCameraStream(stream);
//       setShowCamera(true);
//     } catch (error) {
//       console.error("Camera access error:", error);
//       alert("Unable to access camera. Please allow camera permission.");
//     }
//   };

//   useEffect(() => {
//     if (showCamera && videoRef.current && cameraStream) {
//       videoRef.current.srcObject = cameraStream;
//     }
//   }, [showCamera, cameraStream]);

//   const handleCapturePhoto = () => {
//     const video = videoRef.current;
//     const canvas = canvasRef.current;

//     if (!video || !canvas) return;

//     const context = canvas.getContext("2d");
//     canvas.width = video.videoWidth || 300;
//     canvas.height = video.videoHeight || 300;
//     context.drawImage(video, 0, 0, canvas.width, canvas.height);

//     const imageDataUrl = canvas.toDataURL("image/png");
//     setProfileImage(imageDataUrl);
//     handleCloseCamera();
//   };

//   const handleCloseCamera = () => {
//     if (cameraStream) {
//       cameraStream.getTracks().forEach((track) => track.stop());
//     }
//     setCameraStream(null);
//     setShowCamera(false);
//   };

//   useEffect(() => {
//     return () => {
//       if (cameraStream) {
//         cameraStream.getTracks().forEach((track) => track.stop());
//       }
//     };
//   }, [cameraStream]);

//   const handleSave = async () => {
//     if (!profile.fullName.trim()) {
//       alert("Please enter full name.");
//       return;
//     }

//     if (!profile.email.trim()) {
//       alert("Please enter email.");
//       return;
//     }

//     if (!profile.phone.trim()) {
//       alert("Please enter phone number.");
//       return;
//     }

//     if (!profile.address.trim()) {
//       alert("Please enter address.");
//       return;
//     }

//     const payload = {
//       fullName: profile.fullName,
//       email: profile.email,
//       phone: profile.phone,
//       gender: profile.gender,
//       dob: profile.dob || null,
//       address: profile.address,
//       profileImage: profileImage || "",
//     };

//     try {
//       setLoading(true);

//       const response = await fetch(`${API_BASE_URL}/api/profile/save`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       let data;
//       const contentType = response.headers.get("content-type");

//       if (contentType && contentType.includes("application/json")) {
//         data = await response.json();
//       } else {
//         data = await response.text();
//       }

//       if (!response.ok) {
//         throw new Error(
//           typeof data === "string" ? data : "Failed to save profile"
//         );
//       }

//       localStorage.setItem("userEmail", profile.email);
//       localStorage.setItem("userProfile", JSON.stringify(data));
//       localStorage.setItem("profileCompleted", "true");

//       const pendingCartItem = localStorage.getItem("pendingCartItem");

//       if (pendingCartItem) {
//         const parsed = JSON.parse(pendingCartItem);

//         const cartPayload = {
//           userEmail: profile.email,
//           productId: parsed.product.id,
//           productName: parsed.product.name,
//           category: parsed.product.category || "",
//           price: Number(parsed.product.price),
//           quantity: Number(parsed.quantity || 1),
//           productImage: parsed.product.image || "",
//         };

//         const cartResponse = await fetch(`${API_BASE_URL}/api/cart/add`, {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(cartPayload),
//         });

//         if (!cartResponse.ok) {
//           const cartError = await cartResponse.text();
//           throw new Error(cartError || "Failed to add pending cart item");
//         }

//         localStorage.removeItem("pendingCartItem");
//         alert("Profile saved and item added to cart successfully.");
//         navigate("/cart");
//         return;
//       }

//       alert("Profile saved successfully.");
//       navigate("/");
//     } catch (error) {
//       console.error("Save profile error:", error);
//       alert(error.message || "Could not save profile.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const styles = {
//     page: {
//       minHeight: "100vh",
//       background: "linear-gradient(180deg, #f8f8f8, #ececec)",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       padding: "20px",
//     },
//     card: {
//       width: "100%",
//       maxWidth: "420px",
//       background: "#fff",
//       borderRadius: "24px",
//       boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
//       padding: "28px 22px",
//       position: "relative",
//     },
//     topSection: {
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       marginBottom: "24px",
//     },
//     avatarWrapper: {
//       position: "relative",
//       width: "95px",
//       height: "95px",
//       borderRadius: "50%",
//       background: "#f2f2f2",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       marginBottom: "14px",
//       border: "3px solid #f0f0f0",
//       overflow: "hidden",
//     },
//     avatarImage: {
//       width: "100%",
//       height: "100%",
//       objectFit: "cover",
//       borderRadius: "50%",
//     },
//     cameraBtn: {
//       position: "absolute",
//       right: "0",
//       bottom: "0",
//       width: "32px",
//       height: "32px",
//       borderRadius: "50%",
//       background: "#222",
//       color: "#fff",
//       border: "none",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       cursor: "pointer",
//       zIndex: 2,
//     },
//     photoOptions: {
//       position: "absolute",
//       top: "115px",
//       left: "50%",
//       transform: "translateX(-50%)",
//       width: "220px",
//       background: "#fff",
//       borderRadius: "16px",
//       boxShadow: "0 10px 24px rgba(0,0,0,0.12)",
//       padding: "12px",
//       zIndex: 20,
//     },
//     optionBtn: {
//       width: "100%",
//       display: "flex",
//       alignItems: "center",
//       gap: "10px",
//       padding: "12px 14px",
//       border: "none",
//       background: "#f7f7f7",
//       borderRadius: "12px",
//       cursor: "pointer",
//       marginBottom: "10px",
//       fontSize: "14px",
//       fontWeight: "600",
//       color: "#222",
//     },
//     title: {
//       margin: 0,
//       fontSize: "24px",
//       fontWeight: "700",
//       color: "#222",
//     },
//     subtitle: {
//       marginTop: "6px",
//       fontSize: "14px",
//       color: "#777",
//       textAlign: "center",
//     },
//     formGroup: {
//       marginBottom: "16px",
//     },
//     label: {
//       display: "block",
//       marginBottom: "7px",
//       fontSize: "14px",
//       fontWeight: "600",
//       color: "#333",
//     },
//     input: {
//       width: "100%",
//       padding: "13px 14px",
//       borderRadius: "12px",
//       border: "1px solid #ddd",
//       background: "#fafafa",
//       fontSize: "14px",
//       outline: "none",
//       boxSizing: "border-box",
//     },
//     select: {
//       width: "100%",
//       padding: "13px 14px",
//       borderRadius: "12px",
//       border: "1px solid #ddd",
//       background: "#fafafa",
//       fontSize: "14px",
//       outline: "none",
//       boxSizing: "border-box",
//     },
//     textarea: {
//       width: "100%",
//       padding: "13px 14px",
//       borderRadius: "12px",
//       border: "1px solid #ddd",
//       background: "#fafafa",
//       fontSize: "14px",
//       outline: "none",
//       boxSizing: "border-box",
//       minHeight: "90px",
//       resize: "vertical",
//       fontFamily: "inherit",
//     },
//     saveBtn: {
//       width: "100%",
//       marginTop: "10px",
//       padding: "14px",
//       border: "none",
//       borderRadius: "14px",
//       background: loading ? "#666" : "#222",
//       color: "#fff",
//       fontSize: "15px",
//       fontWeight: "600",
//       cursor: loading ? "not-allowed" : "pointer",
//     },
//     cameraModal: {
//       position: "fixed",
//       inset: 0,
//       background: "rgba(0,0,0,0.65)",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       zIndex: 1000,
//       padding: "20px",
//     },
//     cameraBox: {
//       width: "100%",
//       maxWidth: "420px",
//       background: "#fff",
//       borderRadius: "20px",
//       padding: "18px",
//       textAlign: "center",
//       position: "relative",
//     },
//     closeBtn: {
//       position: "absolute",
//       top: "12px",
//       right: "12px",
//       width: "34px",
//       height: "34px",
//       borderRadius: "50%",
//       border: "none",
//       background: "#f1f1f1",
//       cursor: "pointer",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//     },
//     video: {
//       width: "100%",
//       borderRadius: "16px",
//       background: "#000",
//       marginTop: "18px",
//     },
//     captureBtn: {
//       marginTop: "16px",
//       width: "100%",
//       padding: "13px",
//       border: "none",
//       borderRadius: "14px",
//       background: "#222",
//       color: "#fff",
//       fontSize: "15px",
//       fontWeight: "600",
//       cursor: "pointer",
//     },
//     hiddenCanvas: {
//       display: "none",
//     },
//   };

//   return (
//     <>
//       <div style={styles.page}>
//         <div style={styles.card}>
//           <div style={styles.topSection}>
//             <div style={styles.avatarWrapper}>
//               {profileImage ? (
//                 <img src={profileImage} alt="Profile" style={styles.avatarImage} />
//               ) : (
//                 <FaUserCircle size={58} color="#b0b0b0" />
//               )}

//               <button
//                 style={styles.cameraBtn}
//                 type="button"
//                 onClick={() => setShowPhotoOptions((prev) => !prev)}
//               >
//                 <FaCamera size={12} />
//               </button>
//             </div>

//             {showPhotoOptions && (
//               <div style={styles.photoOptions}>
//                 <button type="button" style={styles.optionBtn} onClick={handleOpenCamera}>
//                   <FaCamera /> Use Camera
//                 </button>

//                 <button type="button" style={styles.optionBtn} onClick={handleOpenFileUpload}>
//                   <FaUpload /> Upload from Files
//                 </button>
//               </div>
//             )}

//             <h2 style={styles.title}>Set Up Profile</h2>
//             <p style={styles.subtitle}>Complete your profile details</p>
//           </div>

//           <input
//             type="file"
//             accept="image/*"
//             ref={fileInputRef}
//             onChange={handleFileChange}
//             style={{ display: "none" }}
//           />

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Full Name</label>
//             <input
//               type="text"
//               name="fullName"
//               value={profile.fullName}
//               onChange={handleChange}
//               placeholder="Enter full name"
//               style={styles.input}
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Email</label>
//             <input
//               type="email"
//               name="email"
//               value={profile.email}
//               onChange={handleChange}
//               placeholder="Enter email"
//               style={styles.input}
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Phone Number</label>
//             <input
//               type="text"
//               name="phone"
//               value={profile.phone}
//               onChange={handleChange}
//               placeholder="Enter phone number"
//               style={styles.input}
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Gender</label>
//             <select
//               name="gender"
//               value={profile.gender}
//               onChange={handleChange}
//               style={styles.select}
//             >
//               <option value="">Select gender</option>
//               <option value="Male">Male</option>
//               <option value="Female">Female</option>
//               <option value="Other">Other</option>
//             </select>
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Date of Birth</label>
//             <input
//               type="date"
//               name="dob"
//               value={profile.dob}
//               onChange={handleChange}
//               style={styles.input}
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Address</label>
//             <textarea
//               name="address"
//               value={profile.address}
//               onChange={handleChange}
//               placeholder="Enter delivery address"
//               style={styles.textarea}
//             />
//           </div>

//           <button
//             type="button"
//             style={styles.saveBtn}
//             onClick={handleSave}
//             disabled={loading}
//           >
//             {loading ? "Saving..." : "Save Profile"}
//           </button>
//         </div>
//       </div>

//       {showCamera && (
//         <div style={styles.cameraModal}>
//           <div style={styles.cameraBox}>
//             <button type="button" style={styles.closeBtn} onClick={handleCloseCamera}>
//               <FaTimes />
//             </button>

//             <h3 style={{ margin: 0, color: "#222" }}>Capture Photo</h3>

//             <video ref={videoRef} autoPlay playsInline style={styles.video} />

//             <button type="button" style={styles.captureBtn} onClick={handleCapturePhoto}>
//               Capture Photo
//             </button>

//             <canvas ref={canvasRef} style={styles.hiddenCanvas} />
//           </div>
//         </div>
//       )}
//     </>
//   );
// }  

























// import React, { useRef, useState, useEffect } from "react";
// import {
//   FaUserCircle,
//   FaCamera,
//   FaUpload,
//   FaTimes,
//   FaEdit,
// } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// export default function ProfilePage() {
//   const navigate = useNavigate();
//   const API_BASE_URL = "http://localhost:8084";

//   const [selectedRole, setSelectedRole] = useState("");
//   const [authMode, setAuthMode] = useState("login");
//   const [loggedInUser, setLoggedInUser] = useState(() => {
//     const saved = localStorage.getItem("authUser");
//     return saved ? JSON.parse(saved) : null;
//   });

//   const [loginData, setLoginData] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//   });

//   const [profile, setProfile] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     gender: "",
//     dob: "",
//     address: "",
//   });

//   const [profileImage, setProfileImage] = useState(null);
//   const [showPhotoOptions, setShowPhotoOptions] = useState(false);
//   const [showCamera, setShowCamera] = useState(false);
//   const [cameraStream, setCameraStream] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [fetchingProfile, setFetchingProfile] = useState(true);
//   const [isEditMode, setIsEditMode] = useState(false);

//   const fileInputRef = useRef(null);
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const savedUser = localStorage.getItem("authUser");

//     if (!savedUser) {
//       setFetchingProfile(false);
//       return;
//     }

//     const user = JSON.parse(savedUser);
//     setLoggedInUser(user);

//     if (user.role === "ADMIN") {
//       navigate("/admin");
//       return;
//     }

//     fetchProfile(user.email);
//   }, [navigate]);

//   const fetchProfile = async (emailArg) => {
//     const email = emailArg || localStorage.getItem("userEmail");

//     if (!email) {
//       setFetchingProfile(false);
//       return;
//     }

//     try {
//       const response = await fetch(
//         `${API_BASE_URL}/api/profile/${encodeURIComponent(email)}`
//       );

//       const data = await response.json();

//       if (!response.ok) {
//         setFetchingProfile(false);
//         return;
//       }

//       setProfile({
//         fullName: data.fullName || "",
//         email: data.email || "",
//         phone: data.phone || "",
//         gender: data.gender || "",
//         dob: data.dob || "",
//         address: data.address || "",
//       });

//       setProfileImage(data.profileImage || null);
//       setFetchingProfile(false);
//       setIsEditMode(false);
//     } catch (error) {
//       console.error("Fetch profile error:", error);
//       setFetchingProfile(false);
//     }
//   };

//   const handleLoginChange = (e) => {
//     const { name, value } = e.target;
//     setLoginData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleLogin = async () => {
//     if (!selectedRole) {
//       alert("Please choose Admin or Customer.");
//       return;
//     }

//     if (!loginData.email.trim() || !loginData.password.trim()) {
//       alert("Please enter email and password.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await fetch(`${API_BASE_URL}/api/profile/login`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           email: loginData.email,
//           password: loginData.password,
//         }),
//       });

//       const data = await response.json().catch(() => null);

//       if (!response.ok) {
//         throw new Error(data || "Login failed");
//       }

//       if (data.role !== selectedRole) {
//         throw new Error(`This account is not a ${selectedRole.toLowerCase()} account.`);
//       }

//       localStorage.setItem("authUser", JSON.stringify(data));
//       localStorage.setItem("userEmail", data.email);
//       setLoggedInUser(data);

//       if (data.role === "ADMIN") {
//         navigate("/admin");
//       } else {
//         await fetchProfile(data.email);
//       }
//     } catch (error) {
//       console.error("Login error:", error);
//       alert(error.message || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleRegister = async () => {
//     if (selectedRole !== "CUSTOMER") {
//       alert("Only customer registration is allowed here.");
//       return;
//     }

//     if (!loginData.fullName.trim()) {
//       alert("Please enter full name.");
//       return;
//     }

//     if (!loginData.email.trim() || !loginData.password.trim()) {
//       alert("Please enter email and password.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await fetch(`${API_BASE_URL}/api/profile/register`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           fullName: loginData.fullName,
//           email: loginData.email,
//           password: loginData.password,
//           role: "CUSTOMER",
//         }),
//       });

//       const data = await response.json().catch(() => null);

//       if (!response.ok) {
//         throw new Error(data || "Registration failed");
//       }

//       alert("Customer account created successfully. Please login.");
//       setAuthMode("login");
//       setLoginData({
//         fullName: "",
//         email: loginData.email,
//         password: "",
//       });
//     } catch (error) {
//       console.error("Register error:", error);
//       alert(error.message || "Registration failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setProfile((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleOpenFileUpload = () => {
//     if (!isEditMode) return;
//     setShowPhotoOptions(false);
//     fileInputRef.current?.click();
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onloadend = () => {
//       setProfileImage(reader.result);
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleOpenCamera = async () => {
//     if (!isEditMode) return;

//     setShowPhotoOptions(false);

//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: true,
//         audio: false,
//       });
//       setCameraStream(stream);
//       setShowCamera(true);
//     } catch (error) {
//       alert("Unable to access camera.");
//     }
//   };

//   useEffect(() => {
//     if (showCamera && videoRef.current && cameraStream) {
//       videoRef.current.srcObject = cameraStream;
//     }
//   }, [showCamera, cameraStream]);

//   const handleCapturePhoto = () => {
//     const video = videoRef.current;
//     const canvas = canvasRef.current;
//     if (!video || !canvas) return;

//     const context = canvas.getContext("2d");
//     canvas.width = video.videoWidth || 300;
//     canvas.height = video.videoHeight || 300;
//     context.drawImage(video, 0, 0, canvas.width, canvas.height);

//     const imageDataUrl = canvas.toDataURL("image/png");
//     setProfileImage(imageDataUrl);
//     handleCloseCamera();
//   };

//   const handleCloseCamera = () => {
//     if (cameraStream) {
//       cameraStream.getTracks().forEach((track) => track.stop());
//     }
//     setCameraStream(null);
//     setShowCamera(false);
//   };

//   const handleEditClick = () => setIsEditMode(true);

//   const handleCancelEdit = async () => {
//     if (loggedInUser?.email) {
//       await fetchProfile(loggedInUser.email);
//     }
//     setIsEditMode(false);
//   };

//   const handleSave = async () => {
//     const payload = {
//       fullName: profile.fullName,
//       email: profile.email,
//       phone: profile.phone,
//       gender: profile.gender,
//       dob: profile.dob || null,
//       address: profile.address,
//       profileImage: profileImage || "",
//       role: loggedInUser?.role || "CUSTOMER",
//       password: loggedInUser?.password || "1234",
//     };

//     try {
//       setLoading(true);

//       const response = await fetch(`${API_BASE_URL}/api/profile/save`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error("Failed to save profile");
//       }

//       localStorage.setItem("userProfile", JSON.stringify(data));
//       setProfile({
//         fullName: data.fullName || "",
//         email: data.email || "",
//         phone: data.phone || "",
//         gender: data.gender || "",
//         dob: data.dob || "",
//         address: data.address || "",
//       });
//       setProfileImage(data.profileImage || null);
//       setIsEditMode(false);

//       alert("Profile saved successfully.");
//     } catch (error) {
//       alert(error.message || "Could not save profile.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const readOnlyStyle = {
//     background: "#f2f3f5",
//     color: "#555",
//     cursor: "not-allowed",
//   };

//   const styles = {
//     page: {
//       minHeight: "100vh",
//       background: "linear-gradient(180deg, #f8f8f8, #ececec)",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       padding: "20px",
//     },
//     card: {
//       width: "100%",
//       maxWidth: "420px",
//       background: "#fff",
//       borderRadius: "24px",
//       boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
//       padding: "28px 22px",
//       position: "relative",
//     },
//     title: {
//       margin: 0,
//       fontSize: "24px",
//       fontWeight: "700",
//       color: "#222",
//       textAlign: "center",
//     },
//     subtitle: {
//       marginTop: "6px",
//       fontSize: "14px",
//       color: "#777",
//       textAlign: "center",
//     },
//     formGroup: { marginBottom: "16px" },
//     label: {
//       display: "block",
//       marginBottom: "7px",
//       fontSize: "14px",
//       fontWeight: "600",
//       color: "#333",
//     },
//     input: {
//       width: "100%",
//       padding: "13px 14px",
//       borderRadius: "12px",
//       border: "1px solid #ddd",
//       background: "#fafafa",
//       fontSize: "14px",
//       outline: "none",
//       boxSizing: "border-box",
//     },
//     select: {
//       width: "100%",
//       padding: "13px 14px",
//       borderRadius: "12px",
//       border: "1px solid #ddd",
//       background: "#fafafa",
//       fontSize: "14px",
//       outline: "none",
//       boxSizing: "border-box",
//     },
//     textarea: {
//       width: "100%",
//       padding: "13px 14px",
//       borderRadius: "12px",
//       border: "1px solid #ddd",
//       background: "#fafafa",
//       fontSize: "14px",
//       outline: "none",
//       boxSizing: "border-box",
//       minHeight: "90px",
//       resize: "vertical",
//       fontFamily: "inherit",
//     },
//     saveBtn: {
//       width: "100%",
//       marginTop: "10px",
//       padding: "14px",
//       border: "none",
//       borderRadius: "14px",
//       background: loading ? "#666" : "#222",
//       color: "#fff",
//       fontSize: "15px",
//       fontWeight: "600",
//       cursor: loading ? "not-allowed" : "pointer",
//     },
//     roleRow: {
//       display: "flex",
//       gap: "10px",
//       marginBottom: "18px",
//     },
//     roleBtn: (active) => ({
//       flex: 1,
//       padding: "12px",
//       borderRadius: "12px",
//       border: active ? "2px solid #222" : "1px solid #ddd",
//       background: active ? "#222" : "#fff",
//       color: active ? "#fff" : "#222",
//       cursor: "pointer",
//       fontWeight: "600",
//     }),
//     switchBtn: {
//       border: "none",
//       background: "transparent",
//       color: "#222",
//       cursor: "pointer",
//       fontWeight: "600",
//       marginTop: "10px",
//     },
//     topSection: {
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       marginBottom: "24px",
//     },
//     avatarWrapper: {
//       position: "relative",
//       width: "95px",
//       height: "95px",
//       borderRadius: "50%",
//       background: "#f2f2f2",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       marginBottom: "14px",
//       border: "3px solid #f0f0f0",
//       overflow: "hidden",
//     },
//     avatarImage: {
//       width: "100%",
//       height: "100%",
//       objectFit: "cover",
//       borderRadius: "50%",
//     },
//     cameraBtn: {
//       position: "absolute",
//       right: "0",
//       bottom: "0",
//       width: "32px",
//       height: "32px",
//       borderRadius: "50%",
//       background: "#222",
//       color: "#fff",
//       border: "none",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       cursor: isEditMode ? "pointer" : "not-allowed",
//       zIndex: 2,
//       opacity: isEditMode ? 1 : 0.6,
//     },
//     photoOptions: {
//       position: "absolute",
//       top: "115px",
//       left: "50%",
//       transform: "translateX(-50%)",
//       width: "220px",
//       background: "#fff",
//       borderRadius: "16px",
//       boxShadow: "0 10px 24px rgba(0,0,0,0.12)",
//       padding: "12px",
//       zIndex: 20,
//     },
//     optionBtn: {
//       width: "100%",
//       display: "flex",
//       alignItems: "center",
//       gap: "10px",
//       padding: "12px 14px",
//       border: "none",
//       background: "#f7f7f7",
//       borderRadius: "12px",
//       cursor: "pointer",
//       marginBottom: "10px",
//       fontSize: "14px",
//       fontWeight: "600",
//       color: "#222",
//     },
//     actionRow: {
//       width: "100%",
//       display: "flex",
//       gap: "10px",
//       marginTop: "14px",
//       justifyContent: "center",
//     },
//     editBtn: {
//       border: "none",
//       borderRadius: "12px",
//       padding: "10px 14px",
//       background: "#222",
//       color: "#fff",
//       cursor: "pointer",
//       fontWeight: "600",
//       display: "flex",
//       alignItems: "center",
//       gap: "8px",
//     },
//     cancelBtn: {
//       border: "1px solid #ddd",
//       borderRadius: "12px",
//       padding: "10px 14px",
//       background: "#fff",
//       color: "#222",
//       cursor: "pointer",
//       fontWeight: "600",
//     },
//     cameraModal: {
//       position: "fixed",
//       inset: 0,
//       background: "rgba(0,0,0,0.65)",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       zIndex: 1000,
//       padding: "20px",
//     },
//     cameraBox: {
//       width: "100%",
//       maxWidth: "420px",
//       background: "#fff",
//       borderRadius: "20px",
//       padding: "18px",
//       textAlign: "center",
//       position: "relative",
//     },
//     closeBtn: {
//       position: "absolute",
//       top: "12px",
//       right: "12px",
//       width: "34px",
//       height: "34px",
//       borderRadius: "50%",
//       border: "none",
//       background: "#f1f1f1",
//       cursor: "pointer",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//     },
//     video: {
//       width: "100%",
//       borderRadius: "16px",
//       background: "#000",
//       marginTop: "18px",
//     },
//     captureBtn: {
//       marginTop: "16px",
//       width: "100%",
//       padding: "13px",
//       border: "none",
//       borderRadius: "14px",
//       background: "#222",
//       color: "#fff",
//       fontSize: "15px",
//       fontWeight: "600",
//       cursor: "pointer",
//     },
//   };

//   if (!loggedInUser) {
//     return (
//       <div style={styles.page}>
//         <div style={styles.card}>
//           <h2 style={styles.title}>
//             {authMode === "login" ? "Login" : "Customer Register"}
//           </h2>
//           <p style={styles.subtitle}>
//             Choose who you are and continue
//           </p>

//           <div style={styles.roleRow}>
//             <button
//               type="button"
//               style={styles.roleBtn(selectedRole === "ADMIN")}
//               onClick={() => setSelectedRole("ADMIN")}
//             >
//               Admin
//             </button>
//             <button
//               type="button"
//               style={styles.roleBtn(selectedRole === "CUSTOMER")}
//               onClick={() => setSelectedRole("CUSTOMER")}
//             >
//               Customer
//             </button>
//           </div>

//           {authMode === "register" && (
//             <div style={styles.formGroup}>
//               <label style={styles.label}>Full Name</label>
//               <input
//                 type="text"
//                 name="fullName"
//                 value={loginData.fullName}
//                 onChange={handleLoginChange}
//                 style={styles.input}
//                 placeholder="Enter full name"
//               />
//             </div>
//           )}

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Email</label>
//             <input
//               type="email"
//               name="email"
//               value={loginData.email}
//               onChange={handleLoginChange}
//               style={styles.input}
//               placeholder="Enter email"
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Password</label>
//             <input
//               type="password"
//               name="password"
//               value={loginData.password}
//               onChange={handleLoginChange}
//               style={styles.input}
//               placeholder="Enter password"
//             />
//           </div>

//           <button
//             type="button"
//             style={styles.saveBtn}
//             onClick={authMode === "login" ? handleLogin : handleRegister}
//             disabled={loading}
//           >
//             {loading
//               ? "Please wait..."
//               : authMode === "login"
//               ? "Login"
//               : "Register"}
//           </button>

//           <div style={{ textAlign: "center" }}>
//             {selectedRole === "CUSTOMER" && (
//               <button
//                 type="button"
//                 style={styles.switchBtn}
//                 onClick={() =>
//                   setAuthMode((prev) => (prev === "login" ? "register" : "login"))
//                 }
//               >
//                 {authMode === "login"
//                   ? "Don’t have an account? Register"
//                   : "Already have an account? Login"}
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (fetchingProfile) {
//     return (
//       <div style={styles.page}>
//         <div style={styles.card}>
//           <p style={{ textAlign: "center" }}>Loading profile...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <>
//       <div style={styles.page}>
//         <div style={styles.card}>
//           <div style={styles.topSection}>
//             <div style={styles.avatarWrapper}>
//               {profileImage ? (
//                 <img src={profileImage} alt="Profile" style={styles.avatarImage} />
//               ) : (
//                 <FaUserCircle size={58} color="#b0b0b0" />
//               )}

//               <button
//                 style={styles.cameraBtn}
//                 type="button"
//                 onClick={() => {
//                   if (!isEditMode) return;
//                   setShowPhotoOptions((prev) => !prev);
//                 }}
//               >
//                 <FaCamera size={12} />
//               </button>
//             </div>

//             {showPhotoOptions && isEditMode && (
//               <div style={styles.photoOptions}>
//                 <button type="button" style={styles.optionBtn} onClick={handleOpenCamera}>
//                   <FaCamera /> Use Camera
//                 </button>

//                 <button type="button" style={styles.optionBtn} onClick={handleOpenFileUpload}>
//                   <FaUpload /> Upload from Files
//                 </button>
//               </div>
//             )}

//             <h2 style={styles.title}>My Profile</h2>
//             <p style={styles.subtitle}>
//               {isEditMode ? "Edit your profile details" : "Your saved profile details"}
//             </p>

//             <div style={styles.actionRow}>
//               {!isEditMode ? (
//                 <button type="button" style={styles.editBtn} onClick={handleEditClick}>
//                   <FaEdit /> Edit Profile
//                 </button>
//               ) : (
//                 <button type="button" style={styles.cancelBtn} onClick={handleCancelEdit}>
//                   Cancel
//                 </button>
//               )}
//             </div>
//           </div>

//           <input
//             type="file"
//             accept="image/*"
//             ref={fileInputRef}
//             onChange={handleFileChange}
//             style={{ display: "none" }}
//           />

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Full Name</label>
//             <input
//               type="text"
//               name="fullName"
//               value={profile.fullName}
//               onChange={handleChange}
//               style={{ ...styles.input, ...(!isEditMode ? readOnlyStyle : {}) }}
//               disabled={!isEditMode}
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Email</label>
//             <input
//               type="email"
//               name="email"
//               value={profile.email}
//               onChange={handleChange}
//               style={{ ...styles.input, ...(!isEditMode ? readOnlyStyle : {}) }}
//               disabled={!isEditMode}
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Phone Number</label>
//             <input
//               type="text"
//               name="phone"
//               value={profile.phone}
//               onChange={handleChange}
//               style={{ ...styles.input, ...(!isEditMode ? readOnlyStyle : {}) }}
//               disabled={!isEditMode}
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Gender</label>
//             <select
//               name="gender"
//               value={profile.gender}
//               onChange={handleChange}
//               style={{ ...styles.select, ...(!isEditMode ? readOnlyStyle : {}) }}
//               disabled={!isEditMode}
//             >
//               <option value="">Select gender</option>
//               <option value="Male">Male</option>
//               <option value="Female">Female</option>
//               <option value="Other">Other</option>
//             </select>
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Date of Birth</label>
//             <input
//               type="date"
//               name="dob"
//               value={profile.dob || ""}
//               onChange={handleChange}
//               style={{ ...styles.input, ...(!isEditMode ? readOnlyStyle : {}) }}
//               disabled={!isEditMode}
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Address</label>
//             <textarea
//               name="address"
//               value={profile.address}
//               onChange={handleChange}
//               style={{ ...styles.textarea, ...(!isEditMode ? readOnlyStyle : {}) }}
//               disabled={!isEditMode}
//             />
//           </div>

//           {isEditMode && (
//             <button type="button" style={styles.saveBtn} onClick={handleSave}>
//               {loading ? "Saving..." : "Save Profile"}
//             </button>
//           )}
//         </div>
//       </div>

//       {showCamera && (
//         <div style={styles.cameraModal}>
//           <div style={styles.cameraBox}>
//             <button type="button" style={styles.closeBtn} onClick={handleCloseCamera}>
//               <FaTimes />
//             </button>

//             <h3 style={{ margin: 0, color: "#222" }}>Capture Photo</h3>
//             <video ref={videoRef} autoPlay playsInline style={styles.video} />
//             <button type="button" style={styles.captureBtn} onClick={handleCapturePhoto}>
//               Capture Photo
//             </button>
//             <canvas ref={canvasRef} style={{ display: "none" }} />
//           </div>
//         </div>
//       )}
//     </>
//   );
// }   




























// import React, { useRef, useState, useEffect } from "react";
// import {
//   FaUserCircle,
//   FaCamera,
//   FaUpload,
//   FaTimes,
//   FaEdit,
// } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// export default function ProfilePage() {
//   const navigate = useNavigate();
//   const API_BASE_URL = "http://localhost:8084";

//   const [selectedRole, setSelectedRole] = useState("");
//   const [authMode, setAuthMode] = useState("login");
//   const [loggedInUser, setLoggedInUser] = useState(() => {
//     const saved = localStorage.getItem("authUser");
//     return saved ? JSON.parse(saved) : null;
//   });

//   const [loginData, setLoginData] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//   });

//   const [profile, setProfile] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     gender: "",
//     dob: "",
//     address: "",
//   });

//   const [profileImage, setProfileImage] = useState(null);
//   const [showPhotoOptions, setShowPhotoOptions] = useState(false);
//   const [showCamera, setShowCamera] = useState(false);
//   const [cameraStream, setCameraStream] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [fetchingProfile, setFetchingProfile] = useState(true);
//   const [isEditMode, setIsEditMode] = useState(false);

//   const fileInputRef = useRef(null);
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     const savedUser = localStorage.getItem("authUser");

//     if (!savedUser) {
//       setFetchingProfile(false);
//       return;
//     }

//     const user = JSON.parse(savedUser);
//     setLoggedInUser(user);

//     if (user.role === "ADMIN") {
//       navigate("/admin");
//       return;
//     }

//     fetchProfile(user.email);
//   }, [navigate]);

//   const parseResponse = async (response) => {
//     const contentType = response.headers.get("content-type") || "";

//     if (contentType.includes("application/json")) {
//       return await response.json();
//     }

//     return await response.text();
//   };

//   const fetchProfile = async (emailArg) => {
//     const email = emailArg || localStorage.getItem("userEmail");

//     if (!email) {
//       setFetchingProfile(false);
//       return;
//     }

//     try {
//       const response = await fetch(
//         `${API_BASE_URL}/api/profile/${encodeURIComponent(email)}`
//       );

//       const data = await parseResponse(response);

//       if (!response.ok) {
//         setFetchingProfile(false);
//         return;
//       }

//       setProfile({
//         fullName: data.fullName || "",
//         email: data.email || "",
//         phone: data.phone || "",
//         gender: data.gender || "",
//         dob: data.dob || "",
//         address: data.address || "",
//       });

//       setProfileImage(data.profileImage || null);

//       const updatedUser = {
//         ...(loggedInUser || {}),
//         id: data.id,
//         fullName: data.fullName || "",
//         email: data.email || "",
//         role: "CUSTOMER",
//       };

//       localStorage.setItem("authUser", JSON.stringify(updatedUser));
//       localStorage.setItem("userEmail", data.email || email);
//       localStorage.setItem("userProfile", JSON.stringify(data));
//       setLoggedInUser(updatedUser);

//       setFetchingProfile(false);
//       setIsEditMode(false);
//     } catch (error) {
//       console.error("Fetch profile error:", error);
//       setFetchingProfile(false);
//     }
//   };

//   const handleLoginChange = (e) => {
//     const { name, value } = e.target;
//     setLoginData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleLogin = async () => {
//     if (!selectedRole) {
//       alert("Please choose Admin or Customer.");
//       return;
//     }

//     if (!loginData.email.trim() || !loginData.password.trim()) {
//       alert("Please enter email and password.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await fetch(`${API_BASE_URL}/api/profile/login`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           email: loginData.email,
//           password: loginData.password,
//         }),
//       });

//       const data = await parseResponse(response);

//       if (!response.ok) {
//         throw new Error(
//           typeof data === "string" ? data : "Login failed"
//         );
//       }

//       if (data.role !== selectedRole) {
//         throw new Error(
//           `This account is not a ${selectedRole.toLowerCase()} account.`
//         );
//       }

//       localStorage.setItem("authUser", JSON.stringify(data));
//       localStorage.setItem("userEmail", data.email);
//       setLoggedInUser(data);

//       if (data.role === "ADMIN") {
//         navigate("/admin");
//       } else {
//         await fetchProfile(data.email);
//       }
//     } catch (error) {
//       console.error("Login error:", error);
//       alert(error.message || "Login failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleRegister = async () => {
//     if (selectedRole !== "CUSTOMER") {
//       alert("Only customer registration is allowed here.");
//       return;
//     }

//     if (!loginData.fullName.trim()) {
//       alert("Please enter full name.");
//       return;
//     }

//     if (!loginData.email.trim() || !loginData.password.trim()) {
//       alert("Please enter email and password.");
//       return;
//     }

//     try {
//       setLoading(true);

//       const response = await fetch(`${API_BASE_URL}/api/profile/register`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           fullName: loginData.fullName,
//           email: loginData.email,
//           password: loginData.password,
//           role: "CUSTOMER",
//         }),
//       });

//       const data = await parseResponse(response);

//       if (!response.ok) {
//         throw new Error(
//           typeof data === "string" ? data : "Registration failed"
//         );
//       }

//       alert("Customer account created successfully. Please login.");

//       setAuthMode("login");
//       setSelectedRole("CUSTOMER");
//       setLoginData({
//         fullName: "",
//         email: loginData.email,
//         password: "",
//       });
//     } catch (error) {
//       console.error("Register error:", error);
//       alert(error.message || "Registration failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setProfile((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleOpenFileUpload = () => {
//     if (!isEditMode) return;
//     setShowPhotoOptions(false);
//     fileInputRef.current?.click();
//   };

//   const handleFileChange = (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     const reader = new FileReader();
//     reader.onloadend = () => {
//       setProfileImage(reader.result);
//     };
//     reader.readAsDataURL(file);
//   };

//   const handleOpenCamera = async () => {
//     if (!isEditMode) return;

//     setShowPhotoOptions(false);

//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({
//         video: true,
//         audio: false,
//       });
//       setCameraStream(stream);
//       setShowCamera(true);
//     } catch (error) {
//       alert("Unable to access camera.");
//     }
//   };

//   useEffect(() => {
//     if (showCamera && videoRef.current && cameraStream) {
//       videoRef.current.srcObject = cameraStream;
//     }
//   }, [showCamera, cameraStream]);

//   const handleCapturePhoto = () => {
//     const video = videoRef.current;
//     const canvas = canvasRef.current;
//     if (!video || !canvas) return;

//     const context = canvas.getContext("2d");
//     canvas.width = video.videoWidth || 300;
//     canvas.height = video.videoHeight || 300;
//     context.drawImage(video, 0, 0, canvas.width, canvas.height);

//     const imageDataUrl = canvas.toDataURL("image/png");
//     setProfileImage(imageDataUrl);
//     handleCloseCamera();
//   };

//   const handleCloseCamera = () => {
//     if (cameraStream) {
//       cameraStream.getTracks().forEach((track) => track.stop());
//     }
//     setCameraStream(null);
//     setShowCamera(false);
//   };

//   const handleEditClick = () => setIsEditMode(true);

//   const handleCancelEdit = async () => {
//     if (loggedInUser?.email) {
//       await fetchProfile(loggedInUser.email);
//     }
//     setIsEditMode(false);
//   };

//   const handleSave = async () => {
//     if (!profile.fullName.trim()) {
//       alert("Please enter full name.");
//       return;
//     }

//     if (!profile.email.trim()) {
//       alert("Please enter email.");
//       return;
//     }

//     const payload = {
//       fullName: profile.fullName,
//       email: profile.email,
//       phone: profile.phone,
//       gender: profile.gender,
//       dob: profile.dob || null,
//       address: profile.address,
//       profileImage: profileImage || "",
//       role: "CUSTOMER",
//     };

//     try {
//       setLoading(true);

//       const response = await fetch(`${API_BASE_URL}/api/profile/save`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(payload),
//       });

//       const data = await parseResponse(response);

//       if (!response.ok) {
//         throw new Error(
//           typeof data === "string" ? data : "Failed to save profile"
//         );
//       }

//       const updatedUser = {
//         ...(loggedInUser || {}),
//         id: data.id,
//         fullName: data.fullName || "",
//         email: data.email || "",
//         role: "CUSTOMER",
//       };

//       localStorage.setItem("authUser", JSON.stringify(updatedUser));
//       localStorage.setItem("userEmail", data.email || "");
//       localStorage.setItem("userProfile", JSON.stringify(data));

//       setLoggedInUser(updatedUser);
//       setProfile({
//         fullName: data.fullName || "",
//         email: data.email || "",
//         phone: data.phone || "",
//         gender: data.gender || "",
//         dob: data.dob || "",
//         address: data.address || "",
//       });
//       setProfileImage(data.profileImage || null);
//       setIsEditMode(false);

//       alert("Profile saved successfully.");
//     } catch (error) {
//       console.error("Save profile error:", error);
//       alert(error.message || "Could not save profile.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const readOnlyStyle = {
//     background: "#f2f3f5",
//     color: "#555",
//     cursor: "not-allowed",
//   };

//   const styles = {
//     page: {
//       minHeight: "100vh",
//       background: "linear-gradient(180deg, #f8f8f8, #ececec)",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       padding: "20px",
//     },
//     card: {
//       width: "100%",
//       maxWidth: "420px",
//       background: "#fff",
//       borderRadius: "24px",
//       boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
//       padding: "28px 22px",
//       position: "relative",
//     },
//     title: {
//       margin: 0,
//       fontSize: "24px",
//       fontWeight: "700",
//       color: "#222",
//       textAlign: "center",
//     },
//     subtitle: {
//       marginTop: "6px",
//       fontSize: "14px",
//       color: "#777",
//       textAlign: "center",
//     },
//     formGroup: { marginBottom: "16px" },
//     label: {
//       display: "block",
//       marginBottom: "7px",
//       fontSize: "14px",
//       fontWeight: "600",
//       color: "#333",
//     },
//     input: {
//       width: "100%",
//       padding: "13px 14px",
//       borderRadius: "12px",
//       border: "1px solid #ddd",
//       background: "#fafafa",
//       fontSize: "14px",
//       outline: "none",
//       boxSizing: "border-box",
//     },
//     select: {
//       width: "100%",
//       padding: "13px 14px",
//       borderRadius: "12px",
//       border: "1px solid #ddd",
//       background: "#fafafa",
//       fontSize: "14px",
//       outline: "none",
//       boxSizing: "border-box",
//     },
//     textarea: {
//       width: "100%",
//       padding: "13px 14px",
//       borderRadius: "12px",
//       border: "1px solid #ddd",
//       background: "#fafafa",
//       fontSize: "14px",
//       outline: "none",
//       boxSizing: "border-box",
//       minHeight: "90px",
//       resize: "vertical",
//       fontFamily: "inherit",
//     },
//     saveBtn: {
//       width: "100%",
//       marginTop: "10px",
//       padding: "14px",
//       border: "none",
//       borderRadius: "14px",
//       background: loading ? "#666" : "#222",
//       color: "#fff",
//       fontSize: "15px",
//       fontWeight: "600",
//       cursor: loading ? "not-allowed" : "pointer",
//     },
//     roleRow: {
//       display: "flex",
//       gap: "10px",
//       marginBottom: "18px",
//     },
//     roleBtn: (active) => ({
//       flex: 1,
//       padding: "12px",
//       borderRadius: "12px",
//       border: active ? "2px solid #222" : "1px solid #ddd",
//       background: active ? "#222" : "#fff",
//       color: active ? "#fff" : "#222",
//       cursor: "pointer",
//       fontWeight: "600",
//     }),
//     switchBtn: {
//       border: "none",
//       background: "transparent",
//       color: "#222",
//       cursor: "pointer",
//       fontWeight: "600",
//       marginTop: "10px",
//     },
//     topSection: {
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       marginBottom: "24px",
//     },
//     avatarWrapper: {
//       position: "relative",
//       width: "95px",
//       height: "95px",
//       borderRadius: "50%",
//       background: "#f2f2f2",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       marginBottom: "14px",
//       border: "3px solid #f0f0f0",
//       overflow: "hidden",
//     },
//     avatarImage: {
//       width: "100%",
//       height: "100%",
//       objectFit: "cover",
//       borderRadius: "50%",
//     },
//     cameraBtn: {
//       position: "absolute",
//       right: "0",
//       bottom: "0",
//       width: "32px",
//       height: "32px",
//       borderRadius: "50%",
//       background: "#222",
//       color: "#fff",
//       border: "none",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       cursor: isEditMode ? "pointer" : "not-allowed",
//       zIndex: 2,
//       opacity: isEditMode ? 1 : 0.6,
//     },
//     photoOptions: {
//       position: "absolute",
//       top: "115px",
//       left: "50%",
//       transform: "translateX(-50%)",
//       width: "220px",
//       background: "#fff",
//       borderRadius: "16px",
//       boxShadow: "0 10px 24px rgba(0,0,0,0.12)",
//       padding: "12px",
//       zIndex: 20,
//     },
//     optionBtn: {
//       width: "100%",
//       display: "flex",
//       alignItems: "center",
//       gap: "10px",
//       padding: "12px 14px",
//       border: "none",
//       background: "#f7f7f7",
//       borderRadius: "12px",
//       cursor: "pointer",
//       marginBottom: "10px",
//       fontSize: "14px",
//       fontWeight: "600",
//       color: "#222",
//     },
//     actionRow: {
//       width: "100%",
//       display: "flex",
//       gap: "10px",
//       marginTop: "14px",
//       justifyContent: "center",
//     },
//     editBtn: {
//       border: "none",
//       borderRadius: "12px",
//       padding: "10px 14px",
//       background: "#222",
//       color: "#fff",
//       cursor: "pointer",
//       fontWeight: "600",
//       display: "flex",
//       alignItems: "center",
//       gap: "8px",
//     },
//     cancelBtn: {
//       border: "1px solid #ddd",
//       borderRadius: "12px",
//       padding: "10px 14px",
//       background: "#fff",
//       color: "#222",
//       cursor: "pointer",
//       fontWeight: "600",
//     },
//     cameraModal: {
//       position: "fixed",
//       inset: 0,
//       background: "rgba(0,0,0,0.65)",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       zIndex: 1000,
//       padding: "20px",
//     },
  //   cameraBox: {
  //     width: "100%",
  //     maxWidth: "420px",
  //     background: "#fff",
  //     borderRadius: "20px",
  //     padding: "18px",
  //     textAlign: "center",
  //     position: "relative",
  //   },
  //   closeBtn: {
  //     position: "absolute",
  //     top: "12px",
  //     right: "12px",
  //     width: "34px",
  //     height: "34px",
  //     borderRadius: "50%",
  //     border: "none",
  //     background: "#f1f1f1",
  //     cursor: "pointer",
  //     display: "flex",
  //     justifyContent: "center",
  //     alignItems: "center",
  //   },
  //   video: {
  //     width: "100%",
  //     borderRadius: "16px",
  //     background: "#000",
  //     marginTop: "18px",
  //   },
  //   captureBtn: {
  //     marginTop: "16px",
  //     width: "100%",
  //     padding: "13px",
  //     border: "none",
  //     borderRadius: "14px",
  //     background: "#222",
  //     color: "#fff",
  //     fontSize: "15px",
  //     fontWeight: "600",
  //     cursor: "pointer",
  //   },
  // };

//   if (!loggedInUser) {
//     return (
//       <div style={styles.page}>
//         <div style={styles.card}>
//           <h2 style={styles.title}>
//             {authMode === "login" ? "Login" : "Customer Register"}
//           </h2>
//           <p style={styles.subtitle}>Choose who you are and continue</p>

//           <div style={styles.roleRow}>
//             <button
//               type="button"
//               style={styles.roleBtn(selectedRole === "ADMIN")}
//               onClick={() => setSelectedRole("ADMIN")}
//             >
//               Admin
//             </button>
//             <button
//               type="button"
//               style={styles.roleBtn(selectedRole === "CUSTOMER")}
//               onClick={() => setSelectedRole("CUSTOMER")}
//             >
//               Customer
//             </button>
//           </div>

//           {authMode === "register" && (
//             <div style={styles.formGroup}>
//               <label style={styles.label}>Full Name</label>
//               <input
//                 type="text"
//                 name="fullName"
//                 value={loginData.fullName}
//                 onChange={handleLoginChange}
//                 style={styles.input}
//                 placeholder="Enter full name"
//               />
//             </div>
//           )}

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Email</label>
//             <input
//               type="email"
//               name="email"
//               value={loginData.email}
//               onChange={handleLoginChange}
//               style={styles.input}
//               placeholder="Enter email"
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Password</label>
//             <input
//               type="password"
//               name="password"
//               value={loginData.password}
//               onChange={handleLoginChange}
//               style={styles.input}
//               placeholder="Enter password"
//             />
//           </div>

//           <button
//             type="button"
//             style={styles.saveBtn}
//             onClick={authMode === "login" ? handleLogin : handleRegister}
//             disabled={loading}
//           >
//             {loading
//               ? "Please wait..."
//               : authMode === "login"
//               ? "Login"
//               : "Register"}
//           </button>

//           <div style={{ textAlign: "center" }}>
//             {selectedRole === "CUSTOMER" && (
//               <button
//                 type="button"
//                 style={styles.switchBtn}
//                 onClick={() =>
//                   setAuthMode((prev) => (prev === "login" ? "register" : "login"))
//                 }
//               >
//                 {authMode === "login"
//                   ? "Don’t have an account? Register"
//                   : "Already have an account? Login"}
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (fetchingProfile) {
//     return (
//       <div style={styles.page}>
//         <div style={styles.card}>
//           <p style={{ textAlign: "center" }}>Loading profile...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <>
//       <div style={styles.page}>
//         <div style={styles.card}>
//           <div style={styles.topSection}>
//             <div style={styles.avatarWrapper}>
//               {profileImage ? (
//                 <img src={profileImage} alt="Profile" style={styles.avatarImage} />
//               ) : (
//                 <FaUserCircle size={58} color="#b0b0b0" />
//               )}

//               <button
//                 style={styles.cameraBtn}
//                 type="button"
//                 onClick={() => {
//                   if (!isEditMode) return;
//                   setShowPhotoOptions((prev) => !prev);
//                 }}
//               >
//                 <FaCamera size={12} />
//               </button>
//             </div>

//             {showPhotoOptions && isEditMode && (
//               <div style={styles.photoOptions}>
//                 <button type="button" style={styles.optionBtn} onClick={handleOpenCamera}>
//                   <FaCamera /> Use Camera
//                 </button>

//                 <button type="button" style={styles.optionBtn} onClick={handleOpenFileUpload}>
//                   <FaUpload /> Upload from Files
//                 </button>
//               </div>
//             )}

//             <h2 style={styles.title}>My Profile</h2>
//             <p style={styles.subtitle}>
//               {isEditMode ? "Edit your profile details" : "Your saved profile details"}
//             </p>

//             <div style={styles.actionRow}>
//               {!isEditMode ? (
//                 <button type="button" style={styles.editBtn} onClick={handleEditClick}>
//                   <FaEdit /> Edit Profile
//                 </button>
//               ) : (
//                 <button type="button" style={styles.cancelBtn} onClick={handleCancelEdit}>
//                   Cancel
//                 </button>
//               )}
//             </div>
//           </div>

//           <input
//             type="file"
//             accept="image/*"
//             ref={fileInputRef}
//             onChange={handleFileChange}
//             style={{ display: "none" }}
//           />

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Full Name</label>
//             <input
//               type="text"
//               name="fullName"
//               value={profile.fullName}
//               onChange={handleChange}
//               style={{ ...styles.input, ...(!isEditMode ? readOnlyStyle : {}) }}
//               disabled={!isEditMode}
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Email</label>
//             <input
//               type="email"
//               name="email"
//               value={profile.email}
//               onChange={handleChange}
//               style={{ ...styles.input, ...(!isEditMode ? readOnlyStyle : {}) }}
//               disabled={!isEditMode}
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Phone Number</label>
//             <input
//               type="text"
//               name="phone"
//               value={profile.phone}
//               onChange={handleChange}
//               style={{ ...styles.input, ...(!isEditMode ? readOnlyStyle : {}) }}
//               disabled={!isEditMode}
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Gender</label>
//             <select
//               name="gender"
//               value={profile.gender}
//               onChange={handleChange}
//               style={{ ...styles.select, ...(!isEditMode ? readOnlyStyle : {}) }}
//               disabled={!isEditMode}
//             >
//               <option value="">Select gender</option>
//               <option value="Male">Male</option>
//               <option value="Female">Female</option>
//               <option value="Other">Other</option>
//             </select>
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Date of Birth</label>
//             <input
//               type="date"
//               name="dob"
//               value={profile.dob || ""}
//               onChange={handleChange}
//               style={{ ...styles.input, ...(!isEditMode ? readOnlyStyle : {}) }}
//               disabled={!isEditMode}
//             />
//           </div>

//           <div style={styles.formGroup}>
//             <label style={styles.label}>Address</label>
//             <textarea
//               name="address"
//               value={profile.address}
//               onChange={handleChange}
//               style={{ ...styles.textarea, ...(!isEditMode ? readOnlyStyle : {}) }}
//               disabled={!isEditMode}
//             />
//           </div>

//           {isEditMode && (
//             <button type="button" style={styles.saveBtn} onClick={handleSave}>
//               {loading ? "Saving..." : "Save Profile"}
//             </button>
//           )}
//         </div>
//       </div>

//       {showCamera && (
//         <div style={styles.cameraModal}>
//           <div style={styles.cameraBox}>
//             <button type="button" style={styles.closeBtn} onClick={handleCloseCamera}>
//               <FaTimes />
//             </button>

//             <h3 style={{ margin: 0, color: "#222" }}>Capture Photo</h3>
//             <video ref={videoRef} autoPlay playsInline style={styles.video} />
//             <button type="button" style={styles.captureBtn} onClick={handleCapturePhoto}>
//               Capture Photo
//             </button>
//             <canvas ref={canvasRef} style={{ display: "none" }} />
//           </div>
//         </div>
//       )}
//     </>
//   );
// }   






























import React, { useRef, useState, useEffect } from "react";
import {
  FaUserCircle,
  FaCamera,
  FaUpload,
  FaTimes,
  FaEdit,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const navigate = useNavigate();
  const API_BASE_URL = "http://localhost:8084";

  const [selectedRole, setSelectedRole] = useState("");
  const [authMode, setAuthMode] = useState("login");
  const [loggedInUser, setLoggedInUser] = useState(() => {
    const saved = localStorage.getItem("authUser");
    return saved ? JSON.parse(saved) : null;
  });

  const [loginData, setLoginData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "",
    dob: "",
    address: "",
  });

  const [profileImage, setProfileImage] = useState(null);
  const [showPhotoOptions, setShowPhotoOptions] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [cameraStream, setCameraStream] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetchingProfile, setFetchingProfile] = useState(true);
  const [isEditMode, setIsEditMode] = useState(false);

  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("authUser");

    if (!savedUser) {
      setFetchingProfile(false);
      return;
    }

    const user = JSON.parse(savedUser);
    setLoggedInUser(user);

    if (user.role === "ADMIN") {
      navigate("/admin");
      return;
    }

    fetchProfile(user.email);
  }, [navigate]);

  const parseResponse = async (response) => {
    const contentType = response.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      return await response.json();
    }

    return await response.text();
  };

  const fetchProfile = async (emailArg) => {
    const email = emailArg || localStorage.getItem("userEmail");

    if (!email) {
      setFetchingProfile(false);
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/profile/${encodeURIComponent(email)}`
      );

      const data = await parseResponse(response);

      if (!response.ok) {
        setFetchingProfile(false);
        return;
      }

      setProfile({
        fullName: data.fullName || "",
        email: data.email || "",
        phone: data.phone || "",
        gender: data.gender || "",
        dob: data.dob || "",
        address: data.address || "",
      });

      setProfileImage(data.profileImage || null);

      const updatedUser = {
        ...(loggedInUser || {}),
        id: data.id,
        fullName: data.fullName || "",
        email: data.email || "",
        role: "CUSTOMER",
      };

      localStorage.setItem("authUser", JSON.stringify(updatedUser));
      localStorage.setItem("userEmail", data.email || email);
      localStorage.setItem("userProfile", JSON.stringify(data));
      setLoggedInUser(updatedUser);

      setFetchingProfile(false);
      setIsEditMode(false);
    } catch (error) {
      console.error("Fetch profile error:", error);
      setFetchingProfile(false);
    }
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async () => {
    if (!selectedRole) {
      alert("Please choose Admin or Customer.");
      return;
    }

    if (!loginData.email.trim() || !loginData.password.trim()) {
      alert("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_BASE_URL}/api/profile/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: loginData.email,
          password: loginData.password,
        }),
      });

      const data = await parseResponse(response);

      if (!response.ok) {
        throw new Error(
          typeof data === "string" ? data : "Login failed"
        );
      }

      if (data.role !== selectedRole) {
        throw new Error(
          `This account is not a ${selectedRole.toLowerCase()} account.`
        );
      }

      localStorage.setItem("authUser", JSON.stringify(data));
      localStorage.setItem("userEmail", data.email);
      setLoggedInUser(data);

      if (data.role === "ADMIN") {
        navigate("/admin");
      } else {
        await fetchProfile(data.email);
      }
    } catch (error) {
      console.error("Login error:", error);
      alert(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (selectedRole !== "CUSTOMER") {
      alert("Only customer registration is allowed here.");
      return;
    }

    if (!loginData.fullName.trim()) {
      alert("Please enter full name.");
      return;
    }

    if (!loginData.email.trim() || !loginData.password.trim()) {
      alert("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_BASE_URL}/api/profile/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: loginData.fullName,
          email: loginData.email,
          password: loginData.password,
          role: "CUSTOMER",
        }),
      });

      const data = await parseResponse(response);

      if (!response.ok) {
        throw new Error(
          typeof data === "string" ? data : "Registration failed"
        );
      }

      alert("Customer account created successfully. Please login.");

      setAuthMode("login");
      setSelectedRole("CUSTOMER");
      setLoginData({
        fullName: "",
        email: loginData.email,
        password: "",
      });
    } catch (error) {
      console.error("Register error:", error);
      alert(error.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ** Handle Profile Image Upload (with File Input) **
  const handleOpenFileUpload = () => {
    if (!isEditMode) return;
    setShowPhotoOptions(false);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfileImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // ** Handle Camera Access **
  const handleOpenCamera = async () => {
    if (!isEditMode) return;

    setShowPhotoOptions(false);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });
      setCameraStream(stream);
      setShowCamera(true);
    } catch (error) {
      alert("Unable to access camera.");
    }
  };

  useEffect(() => {
    if (showCamera && videoRef.current && cameraStream) {
      videoRef.current.srcObject = cameraStream;
    }
  }, [showCamera, cameraStream]);

  const handleCapturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const context = canvas.getContext("2d");
    canvas.width = video.videoWidth || 300;
    canvas.height = video.videoHeight || 300;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageDataUrl = canvas.toDataURL("image/png");
    setProfileImage(imageDataUrl);
    handleCloseCamera();
  };

  const handleCloseCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop());
    }
    setCameraStream(null);
    setShowCamera(false);
  };

  const handleEditClick = () => setIsEditMode(true);

  const handleCancelEdit = async () => {
    if (loggedInUser?.email) {
      await fetchProfile(loggedInUser.email);
    }
    setIsEditMode(false);
  };

  const handleSave = async () => {
    if (!profile.fullName.trim()) {
      alert("Please enter full name.");
      return;
    }

    if (!profile.email.trim()) {
      alert("Please enter email.");
      return;
    }

    const payload = {
      fullName: profile.fullName,
      email: profile.email,
      phone: profile.phone,
      gender: profile.gender,
      dob: profile.dob || null,
      address: profile.address,
      profileImage: profileImage || "",
      role: "CUSTOMER",
    };

    try {
      setLoading(true);

      const response = await fetch(`${API_BASE_URL}/api/profile/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await parseResponse(response);

      if (!response.ok) {
        throw new Error(
          typeof data === "string" ? data : "Failed to save profile"
        );
      }

      const updatedUser = {
        ...(loggedInUser || {}),
        id: data.id,
        fullName: data.fullName || "",
        email: data.email || "",
        role: "CUSTOMER",
      };

      localStorage.setItem("authUser", JSON.stringify(updatedUser));
      localStorage.setItem("userEmail", data.email || "");
      localStorage.setItem("userProfile", JSON.stringify(data));

      setLoggedInUser(updatedUser);
      setProfile({
        fullName: data.fullName || "",
        email: data.email || "",
        phone: data.phone || "",
        gender: data.gender || "",
        dob: data.dob || "",
        address: data.address || "",
      });
      setProfileImage(data.profileImage || null);
      setIsEditMode(false);

      alert("Profile saved successfully.");
    } catch (error) {
      console.error("Save profile error:", error);
      alert(error.message || "Could not save profile.");
    } finally {
      setLoading(false);
    }
  };

  const readOnlyStyle = {
    background: "#f2f3f5",
    color: "#555",
    cursor: "not-allowed",
  };

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(180deg, #f8f8f8, #ececec)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
    },
    card: {
      width: "100%",
      maxWidth: "420px",
      background: "#fff",
      borderRadius: "24px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
      padding: "28px 22px",
      position: "relative",
    },
    title: {
      margin: 0,
      fontSize: "24px",
      fontWeight: "700",
      color: "#222",
      textAlign: "center",
    },
    subtitle: {
      marginTop: "6px",
      fontSize: "14px",
      color: "#777",
      textAlign: "center",
    },
    formGroup: { marginBottom: "16px" },
    label: {
      display: "block",
      marginBottom: "7px",
      fontSize: "14px",
      fontWeight: "600",
      color: "#333",
    },
    input: {
      width: "100%",
      padding: "13px 14px",
      borderRadius: "12px",
      border: "1px solid #ddd",
      background: "#fafafa",
      fontSize: "14px",
      outline: "none",
      boxSizing: "border-box",
    },
    select: {
      width: "100%",
      padding: "13px 14px",
      borderRadius: "12px",
      border: "1px solid #ddd",
      background: "#fafafa",
      fontSize: "14px",
      outline: "none",
      boxSizing: "border-box",
    },
    textarea: {
      width: "100%",
      padding: "13px 14px",
      borderRadius: "12px",
      border: "1px solid #ddd",
      background: "#fafafa",
      fontSize: "14px",
      outline: "none",
      boxSizing: "border-box",
      minHeight: "90px",
      resize: "vertical",
      fontFamily: "inherit",
    },
    saveBtn: {
      width: "100%",
      marginTop: "10px",
      padding: "14px",
      border: "none",
      borderRadius: "14px",
      background: loading ? "#666" : "#222",
      color: "#fff",
      fontSize: "15px",
      fontWeight: "600",
      cursor: loading ? "not-allowed" : "pointer",
    },
    roleRow: {
      display: "flex",
      gap: "10px",
      marginBottom: "18px",
    },
    roleBtn: (active) => ({
      flex: 1,
      padding: "12px",
      borderRadius: "12px",
      border: active ? "2px solid #222" : "1px solid #ddd",
      background: active ? "#222" : "#fff",
      color: active ? "#fff" : "#222",
      cursor: "pointer",
      fontWeight: "600",
    }),
    switchBtn: {
      border: "none",
      background: "transparent",
      color: "#222",
      cursor: "pointer",
      fontWeight: "600",
      marginTop: "10px",
    },
    topSection: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginBottom: "24px",
    },
    avatarWrapper: {
      position: "relative",
      width: "95px",
      height: "95px",
      borderRadius: "50%",
      background: "#f2f2f2",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      marginBottom: "14px",
      border: "3px solid #f0f0f0",
      overflow: "hidden",
    },
    avatarImage: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      borderRadius: "50%",
    },
    cameraBtn: {
      position: "absolute",
      right: "0",
      bottom: "0",
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      background: "#222",
      color: "#fff",
      border: "none",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      cursor: isEditMode ? "pointer" : "not-allowed",
      zIndex: 2,
      opacity: isEditMode ? 1 : 0.6,
    },
    photoOptions: {
      position: "absolute",
      top: "115px",
      left: "50%",
      transform: "translateX(-50%)",
      width: "220px",
      background: "#fff",
      borderRadius: "16px",
      boxShadow: "0 10px 24px rgba(0,0,0,0.12)",
      padding: "12px",
      zIndex: 20,
    },
    optionBtn: {
      width: "100%",
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "12px 14px",
      border: "none",
      background: "#f7f7f7",
      borderRadius: "12px",
      cursor: "pointer",
      marginBottom: "10px",
      fontSize: "14px",
      fontWeight: "600",
      color: "#222",
    },
    actionRow: {
      width: "100%",
      display: "flex",
      gap: "10px",
      marginTop: "14px",
      justifyContent: "center",
    },
    editBtn: {
      border: "none",
      borderRadius: "12px",
      padding: "10px 14px",
      background: "#222",
      color: "#fff",
      cursor: "pointer",
      fontWeight: "600",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    cancelBtn: {
      border: "1px solid #ddd",
      borderRadius: "12px",
      padding: "10px 14px",
      background: "#fff",
      color: "#222",
      cursor: "pointer",
      fontWeight: "600",
    },
    cameraModal: {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.65)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000,
      padding: "20px",
    },
    cameraBox: {
      width: "100%",
      maxWidth: "420px",
      background: "#fff",
      borderRadius: "20px",
      padding: "18px",
      textAlign: "center",
      position: "relative",
    },
    closeBtn: {
      position: "absolute",
      top: "12px",
      right: "12px",
      width: "34px",
      height: "34px",
      borderRadius: "50%",
      border: "none",
      background: "#f1f1f1",
      cursor: "pointer",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    video: {
      width: "100%",
      borderRadius: "16px",
      background: "#000",
      marginTop: "18px",
    },
    captureBtn: {
      marginTop: "16px",
      width: "100%",
      padding: "13px",
      border: "none",
      borderRadius: "14px",
      background: "#222",
      color: "#fff",
      fontSize: "15px",
      fontWeight: "600",
      cursor: "pointer",
    },
  };

  if (!loggedInUser) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <h2 style={styles.title}>
            {authMode === "login" ? "Login" : "Customer Register"}
          </h2>
          <p style={styles.subtitle}>Choose who you are and continue</p>

          <div style={styles.roleRow}>
            <button
              type="button"
              style={styles.roleBtn(selectedRole === "ADMIN")}
              onClick={() => setSelectedRole("ADMIN")}
            >
              Admin
            </button>
            <button
              type="button"
              style={styles.roleBtn(selectedRole === "CUSTOMER")}
              onClick={() => setSelectedRole("CUSTOMER")}
            >
              Customer
            </button>
          </div>

          {authMode === "register" && (
            <div style={styles.formGroup}>
              <label style={styles.label}>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={loginData.fullName}
                onChange={handleLoginChange}
                style={styles.input}
                placeholder="Enter full name"
              />
            </div>
          )}

          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              name="email"
              value={loginData.email}
              onChange={handleLoginChange}
              style={styles.input}
              placeholder="Enter email"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              name="password"
              value={loginData.password}
              onChange={handleLoginChange}
              style={styles.input}
              placeholder="Enter password"
            />
          </div>

          <button
            type="button"
            style={styles.saveBtn}
            onClick={authMode === "login" ? handleLogin : handleRegister}
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : authMode === "login"
              ? "Login"
              : "Register"}
          </button>

          <div style={{ textAlign: "center" }}>
            {selectedRole === "CUSTOMER" && (
              <button
                type="button"
                style={styles.switchBtn}
                onClick={() =>
                  setAuthMode((prev) => (prev === "login" ? "register" : "login"))
                }
              >
                {authMode === "login"
                  ? "Don’t have an account? Register"
                  : "Already have an account? Login"}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (fetchingProfile) {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <p style={{ textAlign: "center" }}>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div style={styles.page}>
        <div style={styles.card}>
          <div style={styles.topSection}>
            <div style={styles.avatarWrapper}>
              {profileImage ? (
                <img src={profileImage} alt="Profile" style={styles.avatarImage} />
              ) : (
                <FaUserCircle size={58} color="#b0b0b0" />
              )}

              <button
                style={styles.cameraBtn}
                type="button"
                onClick={() => {
                  if (!isEditMode) return;
                  setShowPhotoOptions((prev) => !prev);
                }}
              >
                <FaCamera size={12} />
              </button>
            </div>

            {showPhotoOptions && isEditMode && (
              <div style={styles.photoOptions}>
                <button type="button" style={styles.optionBtn} onClick={handleOpenCamera}>
                  <FaCamera /> Use Camera
                </button>

                <button type="button" style={styles.optionBtn} onClick={handleOpenFileUpload}>
                  <FaUpload /> Upload from Files
                </button>
              </div>
            )}

            <h2 style={styles.title}>My Profile</h2>
            <p style={styles.subtitle}>
              {isEditMode ? "Edit your profile details" : "Your saved profile details"}
            </p>

            <div style={styles.actionRow}>
              {!isEditMode ? (
                <button type="button" style={styles.editBtn} onClick={handleEditClick}>
                  <FaEdit /> Edit Profile
                </button>
              ) : (
                <button type="button" style={styles.cancelBtn} onClick={handleCancelEdit}>
                  Cancel
                </button>
              )}
            </div>
          </div>

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            style={{ display: "none" }}
          />

          <div style={styles.formGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={profile.fullName}
              onChange={handleChange}
              style={{ ...styles.input, ...(!isEditMode ? readOnlyStyle : {}) }}
              disabled={!isEditMode}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              style={{ ...styles.input, ...(!isEditMode ? readOnlyStyle : {}) }}
              disabled={!isEditMode}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Phone Number</label>
            <input
              type="text"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              style={{ ...styles.input, ...(!isEditMode ? readOnlyStyle : {}) }}
              disabled={!isEditMode}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Gender</label>
            <select
              name="gender"
              value={profile.gender}
              onChange={handleChange}
              style={{ ...styles.select, ...(!isEditMode ? readOnlyStyle : {}) }}
              disabled={!isEditMode}
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={profile.dob || ""}
              onChange={handleChange}
              style={{ ...styles.input, ...(!isEditMode ? readOnlyStyle : {}) }}
              disabled={!isEditMode}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Address</label>
            <textarea
              name="address"
              value={profile.address}
              onChange={handleChange}
              style={{ ...styles.textarea, ...(!isEditMode ? readOnlyStyle : {}) }}
              disabled={!isEditMode}
            />
          </div>

          {isEditMode && (
            <button type="button" style={styles.saveBtn} onClick={handleSave}>
              {loading ? "Saving..." : "Save Profile"}
            </button>
          )}
        </div>
      </div>

      {showCamera && (
        <div style={styles.cameraModal}>
          <div style={styles.cameraBox}>
            <button type="button" style={styles.closeBtn} onClick={handleCloseCamera}>
              <FaTimes />
            </button>

            <h3 style={{ margin: 0, color: "#222" }}>Capture Photo</h3>
            <video ref={videoRef} autoPlay playsInline style={styles.video} />
            <button type="button" style={styles.captureBtn} onClick={handleCapturePhoto}>
              Capture Photo
            </button>
            <canvas ref={canvasRef} style={{ display: "none" }} />
          </div>
        </div>
      )}
    </>
  );
}