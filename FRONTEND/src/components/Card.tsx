import React from "react";

type CardProps = {
  imageUrl: string;
};

const Card: React.FC<CardProps> = ({ imageUrl }) => {
  return (
    <div
      style={{
        width: "200px",
        border: "1px solid #ddd",
        borderRadius: "10px",
        overflow: "hidden",
        margin: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
      }}
    >
      <img
        src={imageUrl}
        alt="Captura"
        style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
        }}
      />
      <div style={{ padding: "10px", textAlign: "center" }}>
        <p style={{ fontSize: "14px", color: "#333" }}>📷 Captura guardada</p>
      </div>
    </div>
  );
};

export default Card;
