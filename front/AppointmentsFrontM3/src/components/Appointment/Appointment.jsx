import axios from "axios";
import Swal from "sweetalert2";

import {
  AppointmentCard,
  InfoGroup,
  StatusBadge,
  CancelButton,
} from "../ui/AppointmentStyles";

const Appointment = ({ id, date, time, status, onCancel }) => {
  const cancelAppointment = () => {
    axios
      .put(`http://localhost:3000/appointments/cancel/${id}`)
      .then(() => {
        Swal.fire({
          icon: "warning",
          title: "Reservación cancelada",
        });
        onCancel();
      })
      .catch((err) => {
        Swal.fire({
          icon: "error",
          title: err.response?.data?.msg || "Error al cancelar",
        });
      });
  };

  const formattedDate = date.includes("T") ? date.split("T")[0] : date;

  return (
    <AppointmentCard>
      <InfoGroup>
        <span>Fecha</span>
        <p>{formattedDate}</p>
      </InfoGroup>

      <InfoGroup>
        <span>Hora</span>
        <p>{time}</p>
      </InfoGroup>

      <InfoGroup>
        <span>Estado</span>
        <StatusBadge $status={status.toLowerCase()}>{status}</StatusBadge>
      </InfoGroup>

      {status.toLowerCase() !== "cancelled" && (
        <CancelButton onClick={cancelAppointment}>Cancelar</CancelButton>
      )}
    </AppointmentCard>
  );
};

export default Appointment;
