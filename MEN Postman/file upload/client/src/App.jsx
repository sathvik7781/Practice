import React, { useState } from "react";
import axios from "axios";
export default function App() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

  function handleChange(e) {
    console.log(e.target.files[0]);
    const uploadedFile = e.target.files[0];
    setError("");
    setFile[null];
    setPreview("");
    if (!uploadedFile) return;

    const fileType = uploadedFile.type;
    const IMAGE_MAX = 1 * 1024 * 1024; //(1MB = 1* 1024 kb * 1024 bytes)
    const PDF_MAX = 800 * 1024; //(800kb = 800 * 1024 bytes)

    if (fileType.startsWith("image")) {
      if (uploadedFile.size > IMAGE_MAX) {
        setError("Image size is too large,it must be under 1MB");
        return;
      }
      setPreview(URL.createObjectURL(uploadedFile));
    } else if (
      fileType === "application/pdf" ||
      fileType.includes("document")
    ) {
      if (uploadedFile.size > PDF_MAX) {
        setError("PDF/Document size is too large,it must be under 800kb");
        return;
      }
    } else {
      setError("File should be either image,PDF,Document");
    }
    setFile(uploadedFile);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!file) {
      setError("Select a valid File");
      return;
    }
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await axios.post("http://localhost:5000/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      alert("File Uploaded Successfully");
      console.log(res.data);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="file"
          accept="image/*,.pdf,.doc,.docx"
          onChange={handleChange}
        />
        <button>Upload</button>

        {error && <p>Something went wrong:{error}</p>}

        {preview && (
          <div style={{ marginTop: "3%" }}>
            <img src={preview} width="150px" />
          </div>
        )}
      </form>
    </div>
  );
}
