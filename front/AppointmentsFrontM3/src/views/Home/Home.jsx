import studio from "../../assets/studio.webp";
import { Link } from "react-router-dom";
import {
  AppointmentsContainer,
  Title,
  HeroContent,
  HeroImage,
  Description,
} from "../../components/ui/AppointmentStyles";

const Home = () => {
  return (
    <AppointmentsContainer>
      <HeroContent>
        {/* Usamos el estilo en línea solo para el tamaño de fuente puntual */}
        <Title style={{ fontSize: "3rem", marginBottom: "10px" }}>
          Sala de Ensayos
        </Title>

        <HeroImage src={studio} alt="Estudio de grabación" />

        <Description>
          La única sala del país con sistema virtual de reservaciones. ¡
          <Link to="/register">Regístrate ya</Link> y reserva tu espacio!
        </Description>
      </HeroContent>
    </AppointmentsContainer>
  );
};

export default Home;
