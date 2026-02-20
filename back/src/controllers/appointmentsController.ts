// GET /appointments => Obtener el listado de todos los turnos de todos los usuarios.

import { Request, Response } from "express";
import { AppointmentDTO } from "../dto/AppointmentDTO";
import {
  cancelAppointmentService,
  getAppointmentDataService,
  getAppointmentsService,
  scheduleAppointmentService,
} from "../services/appointmentsServices";

export const getAppointmentsController = async (
  req: Request,
  res: Response,
) => {
  try {
    const appointments = await getAppointmentsService();
    if (appointments.length > 0) {
      res
        .status(200)
        .json({
          data: appointments,
          message: "All appointments obtained successfully",
        });
    } else {
      res.status(404).json({ message: "No appointments found" });
    }
  } catch (error) {
    res
      .status(500)
      .json({
        message:
          error instanceof Error
            ? error.message
            : "Unknown error when trying to get appointments",
      });
  }
};

export const getAppointmentDataController = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  try {
    const appointment = await getAppointmentDataService(Number(req.params.id));
    res
      .status(200)
      .json({
        data: appointment,
        message: `Appointment with ID ${req.params.id} obtained successfully`,
      });
  } catch (error) {
    res
      .status(404)
      .json({
        message: error instanceof Error ? error.message : "Unknown error",
      });
  }
};

export const scheduleAppointmentController = async (
  req: Request<unknown, unknown, AppointmentDTO>,
  res: Response,
) => {
  try {
    await scheduleAppointmentService(req.body);
    res.status(201).json({ message: "Appointment scheduled succesfully" });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    res.status(400).json({ message: message });
  }
};

export const cancelAppointmentController = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  try {
    const appointmentToCancel = await cancelAppointmentService(
      Number(req.params.id),
    );
    res
      .status(200)
      .json({
        data: appointmentToCancel,
        message: "Appointment cancelled successfully",
      });
  } catch (error) {
    res
      .status(404)
      .json({
        message: error instanceof Error ? error.message : "Unknown error",
      });
  }
};
