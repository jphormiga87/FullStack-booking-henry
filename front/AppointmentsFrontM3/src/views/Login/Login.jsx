import axios from "axios";
import { useFormik } from "formik";
import { loginSchema } from "../../helpers/validationSchemas";
import styles from "./Login.module.css";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";

const Login = ({ setIsLogged }) => {
  const navigate = useNavigate();

  const loginUser = (values) => {
    axios
      .post("http://localhost:3000/users/login", values)
      .then((response) => {
        Swal.fire({
          icon: "success",
          title: "credenciales correctas",
        });
        setIsLogged(true);
        navigate("/");
        localStorage.setItem("user", JSON.stringify(response.data.user.id));
      })
      .catch((error) => {
        Swal.fire({
          icon: "error",
          title: "credenciales incorrectas",
        });
      });
  };

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    validationSchema: loginSchema,
    onSubmit: loginUser,
  });
  const getInputClass = (fieldName) => {
    return `${styles.input} ${formik.touched[fieldName] && formik.errors[fieldName] ? styles.inputError : ""}`;
  };

  return (
    <div className={styles.loginContainer}>
      <form onSubmit={formik.handleSubmit} className={styles.loginForm}>
        <h1 className={styles.h1Login}>Iniciar Sesión</h1>
        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="username">
            Usuario
          </label>
          <input
            id="username"
            className={getInputClass("username")}
            type="text"
            {...formik.getFieldProps("username")}
          />
          {formik.touched.username && formik.errors.username && (
            <div className={styles.errorMessage}>{formik.errors.username}</div>
          )}
        </div>
        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="password">
            Contraseña
          </label>
          <input
            id="password"
            className={getInputClass("password")}
            type="password"
            {...formik.getFieldProps("password")}
          />
          {formik.touched.password && formik.errors.password && (
            <div className={styles.errorMessage}>{formik.errors.password}</div>
          )}
        </div>
        <button type="submit" className={styles.submitBtn}>
          Entrar
        </button>
        <br />
        <label>
          ¿aún no tienes una cuenta? <Link to="/register"> Regístrate</Link>
        </label>
      </form>
    </div>
  );
};

export default Login;
