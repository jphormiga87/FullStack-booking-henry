import { useEffect, useState } from "react";
//import myAppointments from "../../helpers/myAppointments";
import Appointment from "../../components/Appointment/Appointment";
import styles from "./MyAppointments.module.css";
import axios from "axios";

const MyAppointments = () => {
  //const [apps, setApps] = useState(myAppointments);
  const [apps, setApps] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/appointments")
      .then((res) => setApps(res.data.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <h1>Mis reservaciones</h1>
      <ul className={styles.appointmentCardsContainer}>
        {apps.length > 0 ? (
          apps.map((app) => {
            return (
              <li key={app.id}>
                <Appointment
                  date={app.date}
                  time={app.time}
                  status={app.status}
                />
              </li>
            );
          })
        ) : (
          <li>No hay reservaciones</li>
        )}
      </ul>
    </>
  );
};

export default MyAppointments;
