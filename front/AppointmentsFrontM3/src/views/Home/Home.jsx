import styles from "./Home.module.css"
import MyAppointments from "../Appointments/MyAppointments"

const Home = () => {
    return (
        <div className={styles.container}>
        <h1>Bienvenido a tu sala de ensayos</h1>
        <MyAppointments/>
        </div>
    )
}

export default Home