import { useEffect, useState } from "react";
import axios from "axios";
import Appointment from "../../components/Appointment/Appointment";

import {
  AppointmentsContainer,
  CardsGrid,
  Title,
} from "../../components/ui/AppointmentStyles";

import styled from "styled-components";

const NoAppointmentsMessage = styled.p`
  color: #888;
  font-size: 18px;
  margin-top: 50px;
  text-align: center;
`;

const MyAppointments = () => {
  const [apps, setApps] = useState([]);
  const userId = Number(localStorage.getItem("user"));

  const fetchAppointments = () => {
    axios
      .get("http://localhost:3000/appointments")
      .then((res) => setApps(res.data.data))
      .catch((err) => console.error("Error fetching appointments:", err));
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const userAppointments = apps.filter((app) => app.reservedBy?.id === userId);

  return (
    <AppointmentsContainer>
      <Title>Mis reservaciones</Title>

      {userAppointments.length > 0 ? (
        <CardsGrid>
          {userAppointments.map((app) => (
            <Appointment
              key={app.id}
              id={app.id}
              date={app.date}
              time={app.time}
              status={app.status}
              onCancel={fetchAppointments}
            />
          ))}
        </CardsGrid>
      ) : (
        <NoAppointmentsMessage>No tienes reservaciones</NoAppointmentsMessage>
      )}
    </AppointmentsContainer>
  );
};

export default MyAppointments;
