import { useNavigate } from "react-router-dom";
import styles from "./Login.module.css";
import { useState } from "react";
import { Authentication } from "./Authentication";

export const Login = () => {
  const [user, setUser] = useState("");
  const [password, setPasword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const user1 = Authentication(user, password);
    console.log(user);
    console.log(password);
    if (user1) {
      localStorage.setItem("user", JSON.stringify(user1));
      if (user1.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }
    } else {
      alert("Credenciales inválidas");
    }
  };

  return (
    <section className={styles.centrar}>
      <div className={styles.contenedor}>
        <h2>INICIO DE SESION</h2>
        <form className={styles.loginForm} onSubmit={handleSubmit}>
          <label className={styles.label} htmlFor="username">
            Usuario
          </label>
          <input
            className={styles.input}
            type="text"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            placeholder="Escriba el usuario"
            id="username"
            required
          />
          <label className={styles.label} htmlFor="password">
            Password
          </label>
          <input
            className={styles.input}
            type="password"
            value={password}
            onChange={(e) => setPasword(e.target.value)}
            id="password"
            placeholder="escriba contraseña"
            required
          />
          <button className={styles.button} type="submit">
            Entrar
          </button>
        </form>
      </div>
    </section>
  );
};
