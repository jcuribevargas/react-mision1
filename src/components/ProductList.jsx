import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ onBuy, onDetail }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("productos");

    if (stored) {
      setProducts(JSON.parse(stored));
    } else {
      // Datos de ejemplo si localStorage está vacío
      const defaultProducts = [
        {
          id: 1,
          referencia: "Samsung Galaxy S21",
          pantalla: '6.2" AMOLED',
          almacenamiento: "128GB",
          ram: "8GB",
          precio: 700,
          imagen: "https://via.placeholder.com/150",
        },
        {
          id: 2,
          referencia: "iPhone 13",
          pantalla: '6.1" OLED',
          almacenamiento: "256GB",
          ram: "6GB",
          precio: 999,
          imagen: "https://via.placeholder.com/150",
        },
        {
          id: 3,
          referencia: "Xiaomi Mi 11",
          pantalla: '6.8" AMOLED',
          almacenamiento: "128GB",
          ram: "8GB",
          precio: 600,
          imagen: "https://via.placeholder.com/150",
        },
      ];
      localStorage.setItem("products", JSON.stringify(defaultProducts));
      setProducts(defaultProducts);
    }
  }, []);

  return (
    <div className="products">
      {products.map((prod) => (
        <ProductCard
          key={prod.id}
          product={prod}
          onDetail={() => onDetail(prod)}
          onBuy={() => onBuy(prod)}
        />
      ))}
    </div>
  );
};

export default ProductList;
