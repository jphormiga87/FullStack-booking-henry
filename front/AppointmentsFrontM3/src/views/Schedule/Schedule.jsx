import axios from "axios";
import { useFormik } from "formik";
import { appointmentSchema } from "../../helpers/validationSchemas";
import Swal from "sweetalert2";

import {
  MainWrapper,
  StyledForm,
  Title,
  SubmitButton,
} from "../../components/ui/FormElements";
import FormField from "../../components/ui/FormField";

const Schedule = () => {
  const getTimezoneOffset = () => {
    const now = new Date();
    const offsetMinutes = now.getTimezoneOffset();
    const offsetHours = Math.abs(Math.floor(offsetMinutes / 60));
    const offsetMins = Math.abs(offsetMinutes % 60);
    const sign = offsetMinutes > 0 ? "-" : "+";
    const hh = String(offsetHours).padStart(2, "0");
    const mm = String(offsetMins).padStart(2, "0");
    return `${sign}${hh}:${mm}`;
  };

  const scheduleAppointment = (values) => {
    const { date, time } = values;
    const offset = getTimezoneOffset();
    const formattedDate = `${date}T00:00:00${offset}`;
    const userId = localStorage.getItem("user");

    const dataToSend = { date: formattedDate, time, userId };

    axios
      .post("http://localhost:3000/appointments/schedule", dataToSend)
      .then(() => {
        Swal.fire({ icon: "success", title: "Programación exitosa" });
      })
      .catch((err) => {
        Swal.fire({
          icon: "error",
          title: err.response?.data?.msg || "Error al agendar",
        });
      });
  };

  const formik = useFormik({
    initialValues: { date: "", time: "" },
    validationSchema: appointmentSchema,
    onSubmit: scheduleAppointment,
  });

  const getError = (name) =>
    (formik.touched[name] || formik.values[name]) && formik.errors[name];

  const workingHours = [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];

  return (
    <MainWrapper>
      <StyledForm onSubmit={formik.handleSubmit}>
        <Title>Hacer una reservación</Title>

        <FormField
          label="Fecha"
          type="date"
          name="date"
          min={new Date().toLocaleDateString("en-CA")}
          error={getError("date")}
          {...formik.getFieldProps("date")}
        />

        <FormField
          label="Hora"
          name="time"
          as="select"
          error={getError("time")}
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
        </FormField>

        <SubmitButton
          type="submit"
          disabled={!(formik.isValid && formik.dirty)}
        >
          Reservar
        </SubmitButton>
      </StyledForm>
    </MainWrapper>
  );
};

export default Schedule;
