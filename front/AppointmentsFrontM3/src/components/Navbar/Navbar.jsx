import styles from "./Navbar.module.css";
import logo from "../../assets/logo.png";

const Navbar = () => {
  return (
    <div className={styles.containerNav}>
      <img src={logo} />
      <ul className={styles.containerMenu}>
        {/* con un estado quitar la opción de login cuando el usuario esté
        logineado */}
        <li>Login</li>
        <li>Hacer una reserva</li>
        {/* con un estado quitar estas dos opciones cuando el usuario no esté
        logineado */}
        <li>Mis reservas</li>
        <li>Mi perfil</li>
      </ul>
    </div>
  );
};

export default Navbar;
