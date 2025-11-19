import React, { useState, useEffect } from "react";
import axios from "axios";

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [message, setMessage] = useState("");
  const [userId, setUserId] = useState("");
  const [images, setImages] = useState([]); // 👈 store all uploaded images

  // Fetch all images when page loads
  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      const res = await axios.get("http://localhost:5000/upload/images"); // 👈 backend route to get all images
      setImages(res.data);
      console.log(res.data);
      
    } catch (err) {
      console.error("Error fetching images:", err);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file || !userId) {
      setMessage("Please enter user ID and select a file!");
      return;
    }

    const formData = new FormData();
    formData.append("profile", file);
    formData.append("user_id", userId);
    console.log(formData);
    

    try {
      const res = await axios.post("http://localhost:5000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(res.data.message || "File uploaded successfully!");
      setPreview(null);
      setFile(null);
      fetchImages(); // 👈 refresh image list
    } catch (err) {
      setMessage("File upload failed!");
      console.error(err);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Upload Profile Photo</h2>
      <form onSubmit={handleUpload} style={styles.form}>
        <input
          type="text"
          placeholder="Enter User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          style={styles.input}
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          style={styles.input}
        />

        {preview && <img src={preview} alt="Preview" style={styles.preview} />}

        <button type="submit" style={styles.button}>
          Upload
        </button>
      </form>

      {message && <p style={styles.message}>{message}</p>}

      {/* 👇 Display all uploaded images */}
      <h3 style={{ marginTop: "30px" }}>All Uploaded Images</h3>
      <div style={styles.gallery}>
        {images.length > 0 ? (
          images.map((img, index) => (
            <div key={index} style={styles.card}>
              <img
src={`http://localhost:5000/${img.image_path}`}
                alt="Uploaded"
                style={styles.galleryImg}
              />
              <p>User ID: {img.user_id}</p>
            </div>
          ))
        ) : (
          <p>No images found</p>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "15px",
  },
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    width: "250px",
  },
  preview: {
    width: "150px",
    height: "150px",
    objectFit: "cover",
    borderRadius: "50%",
    border: "2px solid #007bff",
  },
  button: {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
  },
  message: {
    marginTop: "15px",
    fontWeight: "bold",
  },
  gallery: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "10px",
    width: "180px",
  },
  galleryImg: {
    width: "150px",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px",
  },
};

export default FileUpload;
