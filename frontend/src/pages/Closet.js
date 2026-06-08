// Outfit Recommender Project
// Closet JavaScript source code
//
// Author: Kyle Hong, Aashrita Yeligireddy
// Version: 1.0
//

// this page has been modified with the help of Chatgpt
// Prompts: 
// How to make closet grid?
// How to add hover and layover feature?

import { useState } from "react";
import { Link } from "react-router-dom";
import "./Closet.css";
import { Box, Button, Modal, Typography, Select, MenuItem } from "@mui/material";
import { useAuth } from "../contexts/AuthContext";
import config from "../config";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 420,
  bgcolor: "background.paper",
  borderRadius: "12px",
  boxShadow: 24,
  p: 4,
};

export default function Closet() {
  const { user } = useAuth();

  const [file, setFile] = useState(null);
  const [clothingName, setClothingName] = useState("");
  const [clothingType, setClothingType] = useState("Type");
  const [clothingSeason, setClothingSeason] = useState("Season");
  const [clothingMaterial, setClothingMaterial] = useState("Material");
  const [clothingStyle, setClothingStyle] = useState("Style");
  const [clothingColor, setClothingColor] = useState("Color");
  const [clothingPattern, setClothingPattern] = useState("Pattern");

  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setFile(null);
  };

  //const handleFileChange = (e) => setFile(e.target.files[0]);

  // image upload
  const handleChange = async (e) => {
  const selectedFile = e.target.files[0];
  setFile(selectedFile);

  const formData = new FormData();
  formData.append("file", selectedFile);
  formData.append("upload_preset", "closet_preset");

  try {
    const response = await fetch(
      "https://api.cloudinary.com/v1_1/dkzyuelhf/image/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    if (data.secure_url) {
      console.log("Uploaded image URL:", data.secure_url);
      setFile(data.secure_url);
    } else {
      console.error("Upload failed:", data);
    }
  } catch (err) {
    console.error("Upload error:", err);
  }
};

  // Save images to backend
  const handleClick = async () => {
  if (!file || !clothingName) {
    alert("Please provide a name and an image.");
    return;
  }

  const data = {
    userId: user.id,
    name: clothingName,
    type: clothingType,
    color: clothingColor,
    season: clothingSeason,
    material: clothingMaterial,
    pattern: clothingPattern,
    style: clothingStyle,
    photoUrl: file,
    weather: "Warm", // Placeholder because backend requires notNull
  };

  try {
    await fetch(`${config.API_BASE_URL}/items`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    alert("Upload successful!");

    // Reset fields so user can upload another item
    setClothingName("");
    setClothingType("Tops");
    setClothingColor("Red");
    setClothingSeason("Spring");
    setClothingMaterial("Cotton");
    setClothingPattern("None");
    setClothingStyle("Casual");
    setFile(null);

  } catch (err) {
    console.error("Error uploading clothing:", err);
    alert("Upload failed. Try again.");
  }
};

  return (
    <div className="ClosetPage">

      {/* Header */}
      <div className="ClosetHeader">
        <Link to="/HomePage" className="ClosetBack">← Back</Link>
        <h1 className="ClosetTitle">Closet</h1>
        <button className="UploadButton" onClick={handleOpen}>Upload</button>
      </div>

      {/* Closet Grid */}
      <div className="ClosetGrid">
        <button className="ClosetButtonImg" style={{ backgroundImage: "url('https://i.pinimg.com/1200x/4f/6c/c9/4f6cc96b464fa3d28412b6dd66e5d9cd.jpg')" }}>Tops</button>
        <button className="ClosetButtonImg" style={{ backgroundImage: "url('https://i.pinimg.com/1200x/ed/e4/99/ede49942314805902750829b051e26e2.jpg')" }}>Pants</button>
        <button className="ClosetButtonImg" style={{ backgroundImage: "url('https://i.pinimg.com/1200x/00/90/9e/00909ee5dbb3dda5bc6fbaf65a551fed.jpg')" }}>Shorts</button>
        <button className="ClosetButtonImg" style={{ backgroundImage: "url('https://i.pinimg.com/736x/1e/ca/55/1eca55cec80a18cd91d396e0762108f7.jpg')" }}>Shoes</button>
        <button className="ClosetButtonImg" style={{ backgroundImage: "url('https://i.pinimg.com/736x/8e/11/b8/8e11b8a2c38c7b221ef680daecf5ad0d.jpg')" }}>Accessories</button>
        <button className="ClosetButtonImg" style={{ backgroundImage: "url('https://i.pinimg.com/736x/06/57/c2/0657c2e7d244adaf97f3717fdd486c7b.jpg')" }}>Outerwear</button>
      </div>

      {/* Upload modal */}
      <Modal open={open} onClose={handleClose}>
        <Box sx={modalStyle}>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Upload Clothing Item
          </Typography>

          <input
            type="file"
            onChange={handleChange}
            style={{ marginBottom: "1px" }}
          />

          <input
            type="text"
            placeholder="Clothing Name"
            value={clothingName}
            onChange={(e) => setClothingName(e.target.value)}
            style={{
              width: "100%",
              padding: "1px",
              marginBottom: "1px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />

{/* TYPE */}
<Box sx={{ mb: 2 }}>
  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Type</Typography>
<Select
  value={clothingType}
  onChange={(e) => setClothingType(e.target.value)}
  fullWidth
  sx={{ mb: 2 }}
>
  <MenuItem value="Tops">Tops</MenuItem>
  <MenuItem value="Pants">Pants</MenuItem>
  <MenuItem value="Shorts">Shorts</MenuItem>
  <MenuItem value="Outerwear">Outerwear</MenuItem>
  <MenuItem value="Shoes">Shoes</MenuItem>
  <MenuItem value="Accessories">Accessories</MenuItem>
</Select>
</Box>

{/* SEASON */}
<Box sx={{ mb: 2 }}>
  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Season</Typography>
<Select
  value={clothingSeason}
  onChange={(e) => setClothingSeason(e.target.value)}
  fullWidth
  sx={{ mb: 2 }}
>
  <MenuItem value="Spring">Spring</MenuItem>
  <MenuItem value="Summer">Summer</MenuItem>
  <MenuItem value="Fall">Fall</MenuItem>
  <MenuItem value="Winter">Winter</MenuItem>
</Select>
</Box>

{/* MATERIAL */}
<Box sx={{ mb: 2 }}>
  <Typography variant="subtitle2" sx={{ mb: 0.8 }}>Material</Typography>
<Select
  value={clothingMaterial}
  onChange={(e) => setClothingMaterial(e.target.value)}
  fullWidth
  sx={{ mb: 2 }}
>
  <MenuItem value="Cotton">Cotton</MenuItem>
  <MenuItem value="Polyester">Polyester</MenuItem>
  <MenuItem value="Denim">Denim</MenuItem>
  <MenuItem value="Wool">Wool</MenuItem>
  <MenuItem value="Leather">Leather</MenuItem>
  <MenuItem value="Nylon">Nylon</MenuItem>
</Select>
</Box>

{/* STYLE */}
<Box sx={{ mb: 2 }}>
  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Style</Typography>
<Select
  value={clothingStyle}
  onChange={(e) => setClothingStyle(e.target.value)}
  fullWidth
  sx={{ mb: 2 }}
>
  <MenuItem value="Casual">Casual</MenuItem>
  <MenuItem value="Formal">Formal</MenuItem>
  <MenuItem value="Sporty">Sporty</MenuItem>
  <MenuItem value="Streetwear">Streetwear</MenuItem>
  <MenuItem value="Business">Business</MenuItem>
  <MenuItem value="Party">Party</MenuItem>
</Select>
</Box>

{/* COLOR */}
<Box sx={{ mb: 2 }}>
  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Color</Typography>
<Select
  value={clothingColor}
  onChange={(e) => setClothingColor(e.target.value)}
  fullWidth
  sx={{ mb: 2 }}
>
  <MenuItem value="Red">Red</MenuItem>
  <MenuItem value="Blue">Blue</MenuItem>
  <MenuItem value="Black">Black</MenuItem>
  <MenuItem value="White">White</MenuItem>
  <MenuItem value="Green">Green</MenuItem>
  <MenuItem value="Yellow">Yellow</MenuItem>
  <MenuItem value="Beige">Beige</MenuItem>
</Select>
</Box>

{/* PATTERN */}
<Box sx={{ mb: 2 }}>
  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Pattern</Typography>
<Select
  value={clothingPattern}
  onChange={(e) => setClothingPattern(e.target.value)}
  fullWidth
  sx={{ mb: 2 }}
>
  <MenuItem value="None">None</MenuItem>
  <MenuItem value="Striped">Striped</MenuItem>
  <MenuItem value="Plaid">Plaid</MenuItem>
  <MenuItem value="Printed">Printed</MenuItem>
  <MenuItem value="Solid">Solid</MenuItem>
</Select>
</Box>


          <Button
            variant="contained"
            fullWidth
            onClick={handleClick}
            sx={{ mt: 2 }}
          >
            Confirm Upload
          </Button>
        </Box>
      </Modal>
    </div>
  );
}