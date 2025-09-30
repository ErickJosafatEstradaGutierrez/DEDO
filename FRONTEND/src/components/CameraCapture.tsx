import React, { useRef, useEffect } from "react";

type CameraCaptureProps = {
  onUpload: (url: string) => void;
};

const CameraCapture: React.FC<CameraCaptureProps> = ({ onUpload }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Pedir permiso una sola vez al montar el componente
  useEffect(() => {
    if ("Notification" in window) {
      Notification.requestPermission();
    }
  }, []);

  const handleCapture = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("photo", file);

    try {
      const res = await fetch("http://localhost:4000/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (data.url) {
        onUpload(data.url);

        // Mostrar notificación si el permiso ya fue concedido
        if (Notification.permission === "granted") {
          new Notification("Foto subida 🎉", {
            body: "Tu captura se ha guardado correctamente",
          });
        }
      }
    } catch (error) {
      console.error("Error subiendo foto:", error);
    }
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        capture="environment"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleCapture}
      />
      <button onClick={() => fileInputRef.current?.click()} style={{ marginBottom: "20px" }}>
        📸 Captura tu momento
      </button>
    </div>
  );
};

export default CameraCapture;
