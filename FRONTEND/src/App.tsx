import { Routes, Route, Navigate } from "react-router-dom";
import Splash from "./pages/Splash";
import Login from "./pages/Login";
import Galeria from "./pages/Galeria";

function App() {
  return (
    <Routes>
      <Route path="/splash" element={<Splash />} />
      <Route path="/" element={<Login />} />
      <Route path="/galeria" element={<Galeria />} />
      {/* Redirige cualquier ruta desconocida al splash */}
      <Route path="*" element={<Navigate to="/splash" />} />
    </Routes>
  );
}

export default App;
