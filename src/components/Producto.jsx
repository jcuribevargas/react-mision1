import React, { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import ListaProductos from "./ListaProductos";
import "./Producto.css";

const Producto = () => {
  const [producto, setProducto] = useState({
    id: null,
    referencia: "",
    pantalla: "",
    almacenamiento: "",
    ram: "",
    precio: "",
    imagen: null,
  });

  const [productos, setProductos] = useState([]);
  const [editando, setEditando] = useState(false);

  useEffect(() => {
    const productosGuardados = localStorage.getItem("productos");
    if (productosGuardados) {
      setProductos(JSON.parse(productosGuardados));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "imagen") {
      const reader = new FileReader();
      reader.onload = () => {
        setProducto((prev) => ({ ...prev, imagen: reader.result }));
      };
      reader.readAsDataURL(files[0]);
    } else {
      setProducto((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editando) {
      const productosActualizados = productos.map((p) =>
        p.id === producto.id ? producto : p
      );
      setProductos(productosActualizados);
      localStorage.setItem("productos", JSON.stringify(productosActualizados));
      setEditando(false);
    } else {
      const nuevoProducto = { ...producto, id: uuidv4() };
      const nuevosProductos = [...productos, nuevoProducto];
      setProductos(nuevosProductos);
      localStorage.setItem("productos", JSON.stringify(nuevosProductos));
    }

    setProducto({
      id: null,
      referencia: "",
      pantalla: "",
      almacenamiento: "",
      ram: "",
      precio: "",
      imagen: null,
    });
  };

  const handleEditar = (prod) => {
    setProducto(prod);
    setEditando(true);
  };

  const handleEliminar = (id) => {
    const productosFiltrados = productos.filter((p) => p.id !== id);
    setProductos(productosFiltrados);
    localStorage.setItem("productos", JSON.stringify(productosFiltrados));
    if (editando && producto.id === id) {
      setProducto({
        id: null,
        referencia: "",
        pantalla: "",
        almacenamiento: "",
        ram: "",
        precio: "",
        imagen: null,
      });
      setEditando(false);
    }
  };

  return (
    <div>
      <h2>REGISTRAR TELEFONO</h2>
      <form className="containerForm" onSubmit={handleSubmit}>
        <div className="formGroup">
          <label htmlForfor="referencia">Referencia</label>
          <input
            type="text"
            name="referencia"
            placeholder="Referencia"
            value={producto.referencia}
            onChange={handleChange}
            required
          />
        </div>

        <div className="formGroup">
          <label htmlForfor="pantalla">Pantalla</label>
          <input
            type="text"
            name="pantalla"
            placeholder="Pantalla"
            value={producto.pantalla}
            onChange={handleChange}
            required
          />
        </div>

        <div className="formGroup">
          <label htmlForfor="almacenamiento">Almacenamiento</label>
          <input
            className="inputNumero"
            type="text"
            name="almacenamiento"
            placeholder="Almacenamiento"
            value={producto.almacenamiento}
            onChange={handleChange}
            required
          />
        </div>

        <div className="formGroup">
          <label htmlFor="ram">Ram</label>
          <input
            className="inputNumero"
            type="text"
            name="ram"
            placeholder="RAM"
            value={producto.ram}
            onChange={handleChange}
            required
          />
        </div>

        <div className="formGroup">
          <label htmlFor="precio">Precio</label>
          <input
            className="inputNumero"
            type="number"
            name="precio"
            placeholder="Precio"
            value={producto.precio}
            onChange={handleChange}
            required
          />
        </div>

        <div className="formGroup">
          <label htmlForfor="imagen">Foto</label>
          <input
            type="file"
            name="imagen"
            accept="image/*"
            onChange={handleChange}
            required={!editando}
          />
        </div>

        <button type="submit">
          {editando ? "Actualizar Producto" : "Guardar Producto"}
        </button>
        {editando && (
          <button
            type="button"
            onClick={() => {
              setProducto({
                id: null,
                referencia: "",
                pantalla: "",
                almacenamiento: "",
                ram: "",
                precio: "",
                imagen: null,
              });
              setEditando(false);
            }}
          >
            Cancelar
          </button>
        )}
      </form>
      <br />
      <hr />

      <ListaProductos
        productos={productos}
        onEditar={handleEditar}
        onEliminar={handleEliminar}
      />
    </div>
  );
};

export default Producto;
