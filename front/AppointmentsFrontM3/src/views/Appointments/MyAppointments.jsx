import { useEffect, useState } from "react";
import Appointment from "../../components/Appointment/Appointment";
import styles from "./MyAppointments.module.css";
import axios from "axios";

const MyAppointments = () => {
  const [apps, setApps] = useState([]);

  const fetchAppointments = () => {
    axios
      .get("http://localhost:3000/appointments")
      .then((res) => setApps(res.data.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const userId = +localStorage.getItem("user");

  return (
    <div className={styles.mainContainer}>
      <h1 className={styles.title}>Mis reservaciones</h1>

      <ul className={styles.appointmentCardsContainer}>
        {apps.length > 0 ? (
          apps
            .filter((app) => app.reservedBy.id === userId)
            .map((app) => (
              <li key={app.id} className={styles.appointmentItem}>
                <Appointment
                  id={app.id}
                  date={app.date}
                  time={app.time}
                  status={app.status}
                  onCancel={fetchAppointments}
                />
              </li>
            ))
        ) : (
          <li className={styles.noAppointments}>No hay reservaciones</li>
        )}
      </ul>
    </div>
  );
};

export default MyAppointments;
