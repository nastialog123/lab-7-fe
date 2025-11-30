import React from "react";

function Image({ src }) {
  return (
    <div style={{ textAlign: "center" }}>
      <img src={src} alt="Фото" style={{ width: "400px" }} />
    </div>
  );
}

export default Image;
