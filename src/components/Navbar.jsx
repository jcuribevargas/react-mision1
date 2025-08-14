import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <nav style={{ padding: "1em" }}>
      <button style={{ backgroundColor: "transparent" }} onClick={handleLogout}>
        Cerrar Sesión
      </button>
    </nav>
  );
};

export default Navbar;
