import * as Yup from "yup";

const ONLY_LETTERS = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ ]+$/;
const ONLY_NUMBERS = /^\d+$/;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const USERNAME_REGEX = /^[a-zA-Z0-9._]+$/;
const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

export const registerSchema = Yup.object().shape({
  first_name: Yup.string()
    .matches(ONLY_LETTERS, "No debe contener números o caracteres especiales")
    .required("Obligatorio"),

  last_name: Yup.string()
    .matches(ONLY_LETTERS, "No debe contener números o caracteres especiales")
    .required("Obligatorio"),

  email: Yup.string()
    .matches(EMAIL_REGEX, "El formato debe ser ejemplo@correo.com")
    .required("Obligatorio"),

  birthdate: Yup.date()
    .max(new Date(), "Debe ser una fecha pasada")
    .required("Obligatorio"),

  CC: Yup.string()
    .matches(ONLY_NUMBERS, "Solo números")
    .min(8, "Mínimo 8 dígitos")
    .max(10, "Máximo 10 dígitos")
    .required("Obligatorio"),

  username: Yup.string()
    .matches(
      USERNAME_REGEX,
      "Solo letras, números, puntos (.) o guiones bajos (_)",
    )
    .min(4, "Mínimo 4 caracteres")
    .required("Obligatorio"),

  password: Yup.string()
    .matches(
      PASSWORD_REGEX,
      "Mínimo 8 caracteres: 1 Mayus, 1 Minus y 1 Especial",
    )
    .required("Obligatorio"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Las contraseñas no coinciden")
    .required("Obligatorio"),
});

export const loginSchema = Yup.object().shape({
  username: Yup.string().required("El usuario es requerido"),
  password: Yup.string().required("La contraseña es requerida"),
});

export const appointmentSchema = Yup.object().shape({
  date: Yup.date()
    .min(
      new Date(new Date().setHours(0, 0, 0, 0)),
      "La fecha no puede ser anterior a hoy",
    )
    .required("Obligatorio"),

  time: Yup.string()
    .required("Obligatorio")
    .test("time-validation", "Horario inválido", function (value) {
      if (!value) return false;
      const [h, m] = value.split(":").map(Number);
      const now = new Date();
      const { date } = this.parent;

      if (m !== 0) {
        return this.createError({
          message: "Solo se permiten horas en punto (ej. 10:00)",
        });
      }

      const isBusinessHours = h >= 10 && h <= 22;
      if (!isBusinessHours) {
        return this.createError({
          message: "Atendemos de 10:00 AM a 10:00 PM",
        });
      }

      if (date) {
        const selectedDate = new Date(date);
        if (selectedDate.toDateString() === now.toDateString()) {
          const appointmentTime = new Date();
          appointmentTime.setHours(h, m, 0, 0);
          if (appointmentTime <= now) {
            return this.createError({
              message: "La hora seleccionada ya pasó",
            });
          }
        }
      }
      return true;
    }),
});
