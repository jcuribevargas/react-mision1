import React from "react";

const ProductModal = ({ product, onClose }) => {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{product.referencia}</h2>
        <img src={product.imagen} alt={product.referencia} />
        <p>Pantalla: {product.pantalla}</p>
        <p>Almacenamiento: {product.almacenamiento}</p>
        <p>RAM: {product.ram}</p>
        <p>Precio: ${product.precio}</p>
        <button onClick={onClose}>Cerrar</button>
      </div>
    </div>
  );
};

export default ProductModal;
