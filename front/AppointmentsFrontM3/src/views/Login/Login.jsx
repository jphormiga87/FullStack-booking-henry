import axios from "axios";
import { useFormik } from "formik";
import { loginSchema } from "../../helpers/validationSchemas";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";

import {
  MainWrapper,
  StyledForm,
  Title,
  SubmitButton,
} from "../../components/ui/FormElements";
import FormField from "../../components/ui/FormField";
import styled from "styled-components";

const BottomText = styled.p`
  margin-top: 20px;
  text-align: center;
  font-size: 14px;
  color: #888;

  a {
    color: ${(props) => props.theme.colors.primary};
    font-weight: bold;
    &:hover {
      text-decoration: underline;
    }
  }
`;

const Login = ({ setIsLogged }) => {
  const navigate = useNavigate();

  const loginUser = (values) => {
    axios
      .post("http://localhost:3000/users/login", values)
      .then((response) => {
        setIsLogged(true);
        localStorage.setItem("user", JSON.stringify(response.data.user.id));
        navigate("/profile");
      })
      .catch(() => {
        Swal.fire({
          icon: "error",
          title: "Credenciales incorrectas",
        });
      });
  };

  const formik = useFormik({
    initialValues: { username: "", password: "" },
    validationSchema: loginSchema,
    onSubmit: loginUser,
  });

  return (
    <MainWrapper>
      <StyledForm onSubmit={formik.handleSubmit}>
        <Title>Iniciar Sesión</Title>

        <FormField
          label="Usuario"
          name="username"
          type="text"
          placeholder="Tu nombre de usuario"
          error={formik.touched.username && formik.errors.username}
          {...formik.getFieldProps("username")}
        />

        <FormField
          label="Contraseña"
          name="password"
          type="password"
          placeholder="••••••••"
          error={formik.touched.password && formik.errors.password}
          {...formik.getFieldProps("password")}
        />

        <SubmitButton type="submit">Entrar</SubmitButton>

        <BottomText>
          ¿Aún no tienes una cuenta? <Link to="/register">Regístrate</Link>
        </BottomText>
      </StyledForm>
    </MainWrapper>
  );
};

export default Login;
