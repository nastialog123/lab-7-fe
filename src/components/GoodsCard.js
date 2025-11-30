import React from "react";

function GoodsCard({ img, name, price }) {
  return (
    <div style={{ width: "200px", margin: "20px", textAlign: "center" }}>
      <img src={img} alt={name} style={{ width: "120px" }} />
      <h4>{name}</h4>
      <p>Ціна: {price} грн</p>
    </div>
  );
}

export default GoodsCard;
