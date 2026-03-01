import axios from "axios";
import { useFormik } from "formik";
import { appointmentSchema } from "../../helpers/validationSchemas";
import styles from "./Schedule.module.css";
import Swal from "sweetalert2";

const Schedule = () => {
  const getTimezoneOffset = () => {
    const now = new Date();
    const offsetMinutes = now.getTimezoneOffset(); // Ej: 300 para Colombia, -120 para España
    const offsetHours = Math.abs(Math.floor(offsetMinutes / 60));
    const offsetMins = Math.abs(offsetMinutes % 60);
    const sign = offsetMinutes > 0 ? "-" : "+"; // Si el offset es positivo, estamos al Oeste (GTM-)

    // Formateamos para que siempre tenga dos dígitos: "05:00" o "02:00"
    const hh = String(offsetHours).padStart(2, "0");
    const mm = String(offsetMins).padStart(2, "0");

    return `${sign}${hh}:${mm}`;
  };

  const scheduleAppointment = (values) => {
    const { date, time } = values;

    const offset = getTimezoneOffset();
    const formattedDate = `${date}T00:00:00${offset}`;

    const userId = localStorage.getItem("user");

    const dataToSend = {
      date: formattedDate,
      time: time,
      userId,
    };

    axios
      .post("http://localhost:3000/appointments/schedule", dataToSend)
      .then((res) => {
        Swal.fire({
          icon: "success",
          title: "Programación exitosa",
        });
      })
      .catch((err) => {
        Swal.fire({
          icon: "error",
          title: err.response.data.msg,
        });
      });
  };

  const formik = useFormik({
    initialValues: {
      date: "",
      time: "",
    },
    validationSchema: appointmentSchema,
    onSubmit: scheduleAppointment,
  });

  const getInputClass = (fieldName) => {
    const shouldShowError =
      (formik.values[fieldName] || formik.touched[fieldName]) &&
      formik.errors[fieldName];

    return `${styles.input} ${shouldShowError ? styles.inputError : ""}`;
  };

  const workingHours = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];

  return (
    <>
      <div className={styles.mainWrapper}>
        <form onSubmit={formik.handleSubmit} className={styles.scheduleForm}>
          <h1 className={styles.title}>Hacer una reservación</h1>

          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="date">
              Fecha
            </label>
            <input
              id="date"
              className={getInputClass("date")}
              type="date"
              min={new Date().toLocaleDateString("en-CA")}
              {...formik.getFieldProps("date")}
            />
            {(formik.values.date || formik.touched.date) &&
              formik.errors.date && (
                <div className={styles.errorMessage}>{formik.errors.date}</div>
              )}
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.label} htmlFor="time">
              Hora
            </label>
            <select
              id="time"
              className={getInputClass("time")}
              {...formik.getFieldProps("time")}
            >
              <option value="">Selecciona una hora</option>
              {workingHours.map((hour) => (
                <option key={hour} value={`${hour}:00`}>
                  {hour > 12
                    ? `${hour - 12}:00 PM`
                    : `${hour}:00 ${hour === 12 ? "PM" : "AM"}`}
                </option>
              ))}
            </select>
            {(formik.values.time || formik.touched.time) &&
              formik.errors.time && (
                <div className={styles.errorMessage}>{formik.errors.time}</div>
              )}
          </div>
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={!(formik.isValid && formik.dirty)}
          >
            Agendar cita
          </button>
        </form>
      </div>
    </>
  );
};

export default Schedule;
