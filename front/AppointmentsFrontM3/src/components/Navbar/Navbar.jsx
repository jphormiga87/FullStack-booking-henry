import styles from "./Navbar.module.css";
import logo from "../../assets/logo.png";
import Swal from "sweetalert2";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = ({ isLogged, setIsLogged }) => {
  const location = useLocation();
  const isActive = (path) => (location.pathname === path ? styles.active : "");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.setItem("user", "");
    setIsLogged(false);
    navigate("/");
    Swal.fire({
      icon: "warning",
      title: "Sesión cerrada",
    });
  };

  return (
    <div className={styles.containerNav}>
      <Link to="/">
        <img src={logo} />
      </Link>
      <ul className={styles.containerMenu}>
        {!isLogged && (
          <>
            <li>
              <Link to="/login" className={isActive("/login")}>
                Login
              </Link>
            </li>
            <li>
              <Link to="/register" className={isActive("/register")}>
                Registrarse
              </Link>
            </li>
          </>
        )}
        {isLogged && (
          <>
            <li>
              <Link to="/schedule" className={isActive("/schedule")}>
                Hacer una reservación
              </Link>
            </li>

            <li>
              <Link to="/appointments" className={isActive("/appointments")}>
                Mis reservaciones
              </Link>
            </li>

            <li>
              <Link to="/profile" className={isActive("/profile")}>
                Mi perfil
              </Link>
            </li>
            <li>
              <span className={styles.logout} onClick={handleLogout}>
                Cerrar sesión
              </span>
            </li>
          </>
        )}
      </ul>
    </div>
  );
};

export default Navbar;
