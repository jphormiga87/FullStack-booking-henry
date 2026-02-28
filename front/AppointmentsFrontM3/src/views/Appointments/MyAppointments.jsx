import { useEffect, useState } from "react";
import Appointment from "../../components/Appointment/Appointment";
import styles from "./MyAppointments.module.css";
import axios from "axios";

const MyAppointments = () => {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/appointments")
      .then((res) => setApps(res.data.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className={styles.mainContainer}>
      <h1 className={styles.title}>Mis reservaciones</h1>

      <ul className={styles.appointmentCardsContainer}>
        {apps.length > 0 ? (
          apps.map((app) => (
            <li key={app.id} className={styles.appointmentItem}>
              <Appointment
                date={app.date}
                time={app.time}
                status={app.status}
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
