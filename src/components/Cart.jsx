import React from "react";

const Cart = ({ cart, onRemove }) => {
  const total = cart.reduce((acc, item) => acc + Number(item.precio), 0);

  return (
    <div className="cart">
      <h2>Carrito de Compras</h2>
      {cart.length === 0 ? (
        <p>No hay productos en el carrito.</p>
      ) : (
        <ul>
          {cart.map((item, index) => (
            <li key={index}>
              {item.referencia} - ${item.precio}
              <button onClick={() => onRemove(index)}>Eliminar</button>
            </li>
          ))}
        </ul>
      )}
      <h3>Total: ${total}</h3>
    </div>
  );
};

export default Cart;
