import styles from "./Appointment.module.css";

const Appointment = ({ date, time, status }) => {
  return (
    <div className={styles.appointmentCard}>
      <p>Fecha: {date.split("T")[0]}</p>
      <p>Hora: {time}</p>
      <p>Estado: {status}</p>
      <button>Cancelar</button>
    </div>
  );
};

export default Appointment;
