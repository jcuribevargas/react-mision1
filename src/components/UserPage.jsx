import React, { useState, useEffect } from "react";

import ProductModal from "./ProductModal";
import ProductList from "./ProductList";
import Cart from "./Cart";
import "./userPage.css";

export const UserPage = () => {
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleBuy = (product) => {
    setCart([...cart, product]);
  };

  const handleRemove = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    setCart(updatedCart);
  };

  return (
    <div className="container">
      <h1>Tienda de Móviles</h1>

      <ProductList onBuy={handleBuy} onDetail={setSelectedProduct} />

      <Cart cart={cart} onRemove={handleRemove} />

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default UserPage;
