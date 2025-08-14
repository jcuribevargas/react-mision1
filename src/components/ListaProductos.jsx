import React, { useState } from "react";
import "./ListaProductos.css"; // CSS personalizado
import Modal from "./Modal";

const ITEMS_POR_PAGINA = 5;

const ListaProductos = ({ productos, onEditar, onEliminar }) => {
  const [paginaActual, setPaginaActual] = useState(1);
  const [productoDetalle, setProductoDetalle] = useState(null);

  const totalPaginas = Math.ceil(productos.length / ITEMS_POR_PAGINA);

  const productosPaginados = productos.slice(
    (paginaActual - 1) * ITEMS_POR_PAGINA,
    paginaActual * ITEMS_POR_PAGINA
  );

  const handleExportarCSV = () => {
    const encabezados = [
      "Referencia",
      "Pantalla",
      "Almacenamiento",
      "RAM",
      "Precio",
    ];
    const filas = productos.map((p) =>
      [p.referencia, p.pantalla, p.almacenamiento, p.ram, p.precio].join(",")
    );
    const csvContent = [encabezados.join(","), ...filas].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "productos.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <button onClick={handleExportarCSV}>Exportar a CSV</button>

      <table
        border="1"
        cellPadding="10"
        style={{ borderCollapse: "collapse", width: "100%", marginTop: "10px" }}
      >
        <thead>
          <tr>
            <th>Referencia</th>
            <th>Pantalla</th>
            <th>Almacenamiento</th>
            <th>RAM</th>
            <th>Precio</th>
            <th>Imagen</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productosPaginados.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.referencia}</td>
              <td>{prod.pantalla}</td>
              <td>{prod.almacenamiento}</td>
              <td>{prod.ram}</td>
              <td>${prod.precio}</td>
              <td>
                {prod.imagen && (
                  <img src={prod.imagen} alt="Producto" width="80" />
                )}
              </td>
              <td>
                <span
                  title="Ver Detalle"
                  className="icon"
                  onClick={() => setProductoDetalle(prod)}
                >
                  🔍
                </span>{" "}
                <span
                  title="Editar"
                  className="icon"
                  onClick={() => onEditar(prod)}
                >
                  ✏️
                </span>{" "}
                <span
                  title="Eliminar"
                  className="icon"
                  onClick={() => onEliminar(prod.id)}
                >
                  🗑️
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Paginación */}
      <div style={{ marginTop: "10px" }}>
        <button
          onClick={() => setPaginaActual((p) => Math.max(1, p - 1))}
          disabled={paginaActual === 1}
        >
          Anterior
        </button>
        <span style={{ margin: "0 10px" }}>
          Página {paginaActual} de {totalPaginas}
        </span>
        <button
          onClick={() => setPaginaActual((p) => Math.min(totalPaginas, p + 1))}
          disabled={paginaActual === totalPaginas}
        >
          Siguiente
        </button>
      </div>

      <Modal
        isOpen={productoDetalle !== null}
        onClose={() => setProductoDetalle(null)}
      >
        {productoDetalle && (
          <>
            <h3>Detalle del Producto</h3>
            <p>
              <strong>Referencia:</strong> {productoDetalle.referencia}
            </p>
            <p>
              <strong>Pantalla:</strong> {productoDetalle.pantalla}
            </p>
            <p>
              <strong>Almacenamiento:</strong> {productoDetalle.almacenamiento}
            </p>
            <p>
              <strong>RAM:</strong> {productoDetalle.ram}
            </p>
            <p>
              <strong>Precio:</strong> {productoDetalle.precio}
            </p>
            {productoDetalle.imagen && (
              <img src={productoDetalle.imagen} alt="Detalle" width="200" />
            )}
          </>
        )}
      </Modal>
    </div>
  );
};

export default ListaProductos;
