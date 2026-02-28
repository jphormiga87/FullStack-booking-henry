import styles from "./Appointment.module.css";
import axios from "axios";

const Appointment = ({ date, time, status }) => {
  const cancelAppointment = (id) => {
    axios.put(`http://localhost:3000/appointments/cancel/${id}`);
  };

  const statusClassName = `${styles.statusBadge} ${
    status.toLowerCase() === "cancelled"
      ? styles.statusCancelled
      : styles.statusDefault
  }`;

  return (
    <div className={styles.appointmentCard}>
      <div className={styles.infoGroup}>
        <span className={styles.label}>Fecha</span>
        <p className={styles.value}>{date.split("T")[0]}</p>
      </div>

      <div className={styles.infoGroup}>
        <span className={styles.label}>Hora</span>
        <p className={styles.value}>{time}</p>
      </div>

      <div className={styles.infoGroup}>
        <span className={styles.label}>Estado</span>
        <span className={statusClassName}>{status}</span>
      </div>

      {status.toLowerCase() !== "cancelled" && (
        <button onClick={cancelAppointment()} className={styles.cancelBtn}>
          Cancelar
        </button>
      )}
    </div>
  );
};

export default Appointment;
