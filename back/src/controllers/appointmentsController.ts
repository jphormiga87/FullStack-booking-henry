// GET /appointments => Obtener el listado de todos los turnos de todos los usuarios.

import { Request, Response } from "express";
import { AppointmentDTO } from "../dto/AppointmentDTO";


// GET /appointments => Obtener el detalle de un turno específico.

// POST /appointments/schedule => Agendar un nuevo turno.

// PUT /appointments/cancel => Cambiar el estatus de un turno a “cancelled”.

export const getAppointmentsController = (req: Request, res: Response) => {
  // Lógica para obtener todos los turnos
    console.log("Controlador para obtener todos los turnos");
    res.status(200).json({ message: "Turnos obtenidos exitosamente" });
}

export const getAppointmentDataController = (req: Request<{id:string}>, res: Response) => {
  // Lógica para obtener el detalle de un turno específico
  console.log("Controlador para obtener el detalle de un turno específico");
  res.status(200).json({ message: `Detalle del turno con ID ${req.params.id} obtenido exitosamente` });  
}

export const scheduleAppointmentController = (req: Request< unknown, unknown, AppointmentDTO>, res: Response) => {
  // Lógica para agendar un nuevo turno
  console.log("Controlador para agendar un nuevo turno");
  res.status(201).json({ message: "Turno agendado exitosamente" });
}

export const cancelAppointmentController = (req: Request<{id:string}>, res: Response) => {
  // Lógica para cancelar un turno existente
  console.log("Controlador para cancelar un turno existente");
  res.status(200).json({ message: "Turno cancelado exitosamente" });
}