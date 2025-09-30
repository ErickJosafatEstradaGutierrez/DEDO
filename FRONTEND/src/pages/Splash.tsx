import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Splash: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate("/"), 10000); // 2 segundos
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>📸 Galería PWA</h1>
      <p>Cargando...</p>
    </div>
  );
};

export default Splash;
