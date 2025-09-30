import React, { useEffect, useState } from "react";
import Card from "../components/Card";
import CameraCapture from "../components/CameraCapture";

const Galeria: React.FC = () => {
  const [photos, setPhotos] = useState<string[]>([]);

  // cargar fotos existentes
  useEffect(() => {
    fetch("http://localhost:4000/photos")
      .then((res) => res.json())
      .then((data) => setPhotos(data));
  }, []);

  // función para añadir nueva foto después de capturar
  const handleNewPhoto = (url: string) => {
    setPhotos((prev) => [url, ...prev]); // añade al inicio de la lista
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Galería</h2>

      <CameraCapture onUpload={handleNewPhoto} />

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {photos.map((url, index) => (
          <Card key={index} imageUrl={url} />
        ))}
      </div>
    </div>
  );
};

export default Galeria;
