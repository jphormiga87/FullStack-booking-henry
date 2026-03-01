import { useNavigate } from "react-router-dom";
import {
  AppointmentsContainer,
  Title,
  HeroContent,
  Description,
} from "../../components/ui/AppointmentStyles";
import { SubmitButton } from "../../components/ui/FormElements";
import styled from "styled-components";

const ErrorCode = styled.h2`
  font-size: 8rem;
  margin: 0;
  color: ${(props) => props.theme.colors.primary};
  opacity: 0.5;
  line-height: 1;
`;

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <AppointmentsContainer>
      <HeroContent style={{ marginTop: "50px" }}>
        <ErrorCode>404</ErrorCode>

        <Title style={{ marginTop: "0" }}>Página no encontrada</Title>

        <Description>
          Lo sentimos, el espacio que buscas no existe o ha sido movido. ¡No te
          quedes fuera del ensayo!
        </Description>

        <SubmitButton
          onClick={() => navigate("/")}
          style={{ maxWidth: "200px", marginTop: "20px" }}
        >
          Volver al Inicio
        </SubmitButton>
      </HeroContent>
    </AppointmentsContainer>
  );
};

export default ErrorPage;
