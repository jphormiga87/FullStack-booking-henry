import axios from "axios";
import { useFormik } from "formik";
import { registerSchema } from "../../helpers/validationSchemas";
import styles from "./Register.module.css";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const registerUser = (values) => {
    const { confirmPassword, ...userData } = values;
    axios
      .post("http://localhost:3000/users/register", userData)
      .then((res) => {
        Swal.fire({
          icon: "success",
          title: "Registro exitoso",
        });
        navigate("/login");
      })
      .catch((err) => {
        if (err.response.data.msg.includes("email")) {
          Swal.fire({
            icon: "error",
            title: `El correo electrónico ${formik.values.email} ya se encuentra registrado`,
          });
        }

        if (err.response.data.msg.includes("CC")) {
          Swal.fire({
            icon: "error",
            title: `La cédula de ciudadanía ${formik.values.CC} ya se encuentra registrada`,
          });
        }

        if (err.response.data.msg.includes("CC")) {
          Swal.fire({
            icon: "error",
            title: `La cédula de ciudadanía ${formik.values.CC} ya se encuentra registrada`,
          });
        }

        if (err.response.data.msg.includes("username")) {
          Swal.fire({
            icon: "error",
            title: `el nombre de usuario ${formik.values.username} ya se encuentra en uso`,
          });
        }
      });
  };

  const formik = useFormik({
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
      birthdate: "",
      CC: "",
      username: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: registerSchema,
    onSubmit: registerUser,
  });

  const getInputClass = (fieldName) => {
    const shouldShowError =
      (formik.values[fieldName] || formik.touched[fieldName]) &&
      formik.errors[fieldName];

    return `${styles.input} ${shouldShowError ? styles.inputError : ""}`;
  };

  return (
    <div className={styles.mainWrapper}>
      <form onSubmit={formik.handleSubmit} className={styles.registerForm}>
        <h1 className={styles.title}>Registrarse</h1>

        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="first_name">
            Nombres
          </label>
          <input
            id="first_name"
            className={getInputClass("first_name")}
            type="text"
            {...formik.getFieldProps("first_name")}
          />
          {(formik.values.first_name || formik.touched.first_name) &&
            formik.errors.first_name && (
              <div className={styles.errorMessage}>
                {formik.errors.first_name}
              </div>
            )}
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="last_name">
            Apellidos
          </label>
          <input
            id="last_name"
            className={getInputClass("last_name")}
            type="text"
            {...formik.getFieldProps("last_name")}
          />
          {(formik.values.last_name || formik.touched.last_name) &&
            formik.errors.last_name && (
              <div className={styles.errorMessage}>
                {formik.errors.last_name}
              </div>
            )}
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="email">
            Correo electrónico
          </label>
          <input
            id="email"
            className={getInputClass("email")}
            type="text"
            {...formik.getFieldProps("email")}
          />
          {(formik.values.email || formik.touched.email) &&
            formik.errors.email && (
              <div className={styles.errorMessage}>{formik.errors.email}</div>
            )}
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="birthdate">
            Fecha de nacimiento
          </label>
          <input
            id="birthdate"
            className={getInputClass("birthdate")}
            type="date"
            max={new Date().toISOString().split("T")[0]}
            {...formik.getFieldProps("birthdate")}
          />
          {(formik.values.birthdate || formik.touched.birthdate) &&
            formik.errors.birthdate && (
              <div className={styles.errorMessage}>
                {formik.errors.birthdate}
              </div>
            )}
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="CC">
            Cédula de ciudadanía
          </label>
          <input
            id="CC"
            className={getInputClass("CC")}
            type="text"
            {...formik.getFieldProps("CC")}
          />
          {(formik.values.CC || formik.touched.CC) && formik.errors.CC && (
            <div className={styles.errorMessage}>{formik.errors.CC}</div>
          )}
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="username">
            Nombre de usuario
          </label>
          <input
            id="username"
            className={getInputClass("username")}
            type="text"
            {...formik.getFieldProps("username")}
          />
          {(formik.values.username || formik.touched.username) &&
            formik.errors.username && (
              <div className={styles.errorMessage}>
                {formik.errors.username}
              </div>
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
          {(formik.values.password || formik.touched.password) &&
            formik.errors.password && (
              <div className={styles.errorMessage}>
                {formik.errors.password}
              </div>
            )}
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="confirmPassword">
            Confirmar contraseña
          </label>
          <input
            id="confirmPassword"
            className={getInputClass("confirmPassword")}
            type="password"
            {...formik.getFieldProps("confirmPassword")}
          />
          {(formik.values.confirmPassword || formik.touched.confirmPassword) &&
            formik.errors.confirmPassword && (
              <div className={styles.errorMessage}>
                {formik.errors.confirmPassword}
              </div>
            )}
        </div>

        <button
          type="submit"
          className={styles.submitBtn}
          disabled={!(formik.isValid && formik.dirty)}
        >
          Registrarse
        </button>
      </form>
    </div>
  );
};

export default Register;
