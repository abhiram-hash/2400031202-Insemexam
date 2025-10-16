import { useState } from "react";
import axios from "axios";

function FileUpload() {
  const [file, setFile] = useState(null);

  const handleChange = e => setFile(e.target.files[0]);
  const handleUpload = async () => {
    if (!file) return alert("Select a file first");
    const data = new FormData();
    data.append("file", file);
    try {
      // Replace URL below with your API endpoint
      await axios.post("https://api.example.com/upload", data);
      alert("Upload successful!");
    } catch {
      alert("Upload failed.");
    }
  };

  return (
    <div>
      <input type="file" onChange={handleChange} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default FileUpload;
