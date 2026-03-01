import styles from "./Appointment.module.css";
import axios from "axios";
import Swal from "sweetalert2";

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
        console.log(id);
        Swal.fire({
          icon: "error",
          title: err.response.data.msg,
        });
      });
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
        <button onClick={cancelAppointment} className={styles.cancelBtn}>
          Cancelar
        </button>
      )}
    </div>
  );
};

export default Appointment;
