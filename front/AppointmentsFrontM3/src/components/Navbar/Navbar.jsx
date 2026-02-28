import styles from "./Navbar.module.css";
import logo from "../../assets/logo.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className={styles.containerNav}>
      <Link to="/">
        <img src={logo} />
      </Link>
      <ul className={styles.containerMenu}>
        {/* con un estado quitar la opción de login cuando el usuario esté
        logineado */}
        <li>
          <Link to="/login">Login</Link>
        </li>
        {/* con un estado quitar esta opción cuando el usuario esté
        logineado */}
        <li>
          <Link to="/register">Registrarse</Link>
        </li>

        <li>
          <Link to="/schedule">Hacer una reservación</Link>
        </li>

        {/* con un estado quitar estas dos opciones cuando el usuario no esté
        logineado */}
        <li>
          <Link to="/appointments">Mis reservaciones</Link>
        </li>
        <li>
          <Link to="/profile">Mi perfil</Link>
        </li>
      </ul>
    </div>
  );
};

export default Navbar;
