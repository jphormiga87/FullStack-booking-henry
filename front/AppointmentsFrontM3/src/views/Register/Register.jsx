import axios from "axios";
import { useFormik } from "formik";
import { registerSchema } from "../../helpers/validationSchemas";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

import {
  MainWrapper,
  StyledForm,
  Title,
  SubmitButton,
} from "../../components/ui/FormElements";
import FormField from "../../components/ui/FormField";

const Register = () => {
  const navigate = useNavigate();

  const registerUser = (values) => {
    const { confirmPassword, ...userData } = values;
    axios
      .post("http://localhost:3000/users/register", userData)
      .then(() => {
        Swal.fire({ icon: "success", title: "Registro exitoso" });
        navigate("/login");
      })
      .catch((err) => {
        const errorMsg = err.response?.data?.msg || "";
        let title = "Error en el registro";

        if (errorMsg.includes("email"))
          title = `El correo ${values.email} ya está registrado`;
        if (errorMsg.includes("CC"))
          title = `La cédula ${values.CC} ya está registrada`;
        if (errorMsg.includes("username"))
          title = `El usuario ${values.username} ya está en uso`;

        Swal.fire({ icon: "error", title });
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

  const getError = (name) =>
    (formik.touched[name] || formik.values[name]) && formik.errors[name];

  return (
    <MainWrapper>
      <StyledForm onSubmit={formik.handleSubmit} $compact>
        <Title $compact>Registrarse</Title>

        <FormField
          label="Nombres"
          $compact
          {...formik.getFieldProps("first_name")}
          error={getError("first_name")}
        />

        <FormField
          label="Apellidos"
          $compact
          {...formik.getFieldProps("last_name")}
          error={getError("last_name")}
        />

        <FormField
          label="Correo electrónico"
          type="email"
          $compact
          {...formik.getFieldProps("email")}
          error={getError("email")}
        />

        <FormField
          label="Fecha de nacimiento"
          type="date"
          $compact
          max={new Date().toISOString().split("T")[0]}
          {...formik.getFieldProps("birthdate")}
          error={getError("birthdate")}
        />

        <FormField
          label="Cédula de ciudadanía"
          $compact
          {...formik.getFieldProps("CC")}
          error={getError("CC")}
        />

        <FormField
          label="Nombre de usuario"
          $compact
          {...formik.getFieldProps("username")}
          error={getError("username")}
        />

        <FormField
          label="Contraseña"
          type="password"
          $compact
          {...formik.getFieldProps("password")}
          error={getError("password")}
        />

        <FormField
          label="Confirmar contraseña"
          type="password"
          $compact
          {...formik.getFieldProps("confirmPassword")}
          error={getError("confirmPassword")}
        />

        <SubmitButton
          type="submit"
          $compact
          disabled={!(formik.isValid && formik.dirty)}
        >
          Registrarse
        </SubmitButton>
      </StyledForm>
    </MainWrapper>
  );
};

export default Register;
