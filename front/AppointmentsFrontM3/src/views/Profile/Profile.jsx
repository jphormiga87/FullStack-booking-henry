import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { SubmitButton } from "../../components/ui/FormElements";
import {
  AppointmentsContainer,
  AppointmentCard,
  InfoGroup,
  Title,
} from "../../components/ui/AppointmentStyles";
import styled from "styled-components";

const CenterWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
`;

const Profile = () => {
  const [userData, setUserData] = useState({});
  const userId = localStorage.getItem("user");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:3000/users/${userId}`)
      .then((res) => setUserData(res.data.data))
      .catch((err) => console.log(err.response?.data?.msg));
  }, [userId]);

  return (
    <AppointmentsContainer>
      <Title>Mi Perfil</Title>

      <CenterWrapper>
        <AppointmentCard
          style={{
            maxWidth: "400px",
            width: "100%",
            gap: "20px",
            padding: "30px",
          }}
        >
          <InfoGroup>
            <span>Nombres</span>
            <p>{userData.first_name}</p>
          </InfoGroup>

          <InfoGroup>
            <span>Apellidos</span>
            <p>{userData.last_name}</p>
          </InfoGroup>

          <InfoGroup>
            <span>Email</span>
            <p>{userData.email}</p>
          </InfoGroup>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              marginTop: "10px",
              width: "100%",
            }}
          >
            <SubmitButton onClick={() => navigate("/schedule")}>
              Hacer una reservación
            </SubmitButton>

            <SubmitButton
              onClick={() => navigate("/appointments")}
              style={{
                backgroundColor: "transparent",
                border: "1px solid #4a90e2",
                color: "#4a90e2",
              }}
            >
              Mis reservaciones
            </SubmitButton>
          </div>
        </AppointmentCard>
      </CenterWrapper>
    </AppointmentsContainer>
  );
};

export default Profile;
