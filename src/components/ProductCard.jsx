import React from "react";

const ProductCard = ({ product, onDetail, onBuy }) => (
  <div className="card">
    <img src={product.imagen} alt={product.referencia} />
    <h3>{product.referencia}</h3>
    <p>Pantalla: {product.pantalla}</p>
    <p>Almacenamiento: {product.almacenamiento}</p>
    <p>RAM: {product.ram}</p>
    <p>Precio: ${product.precio}</p>
    <button onClick={onDetail}>Ver Detalle</button>
    <button onClick={onBuy}>Comprar</button>
  </div>
);

export default ProductCard;
