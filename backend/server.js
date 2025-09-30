const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();
const PORT = 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Configuración de multer (donde se guardan las imágenes)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // nombre único
  },
});

const upload = multer({ storage });

// Endpoint para subir imagen
app.post("/upload", upload.single("photo"), (req, res) => {
  res.json({ url: `http://localhost:${PORT}/uploads/${req.file.filename}` });
});

// Endpoint para listar imágenes (simple)
const fs = require("fs");
app.get("/photos", (req, res) => {
  fs.readdir("uploads", (err, files) => {
    if (err) return res.status(500).json({ error: "Error leyendo imágenes" });

    const urls = files.map(
      (file) => `http://localhost:${PORT}/uploads/${file}`
    );
    res.json(urls);
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
