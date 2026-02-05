// GET /appointments => Obtener el listado de todos los turnos de todos los usuarios.

import { Request, Response } from "express";
import { AppointmentDTO } from "../dto/AppointmentDTO";
import { cancelAppointmentService, getAppointmentDataService, getAppointmentsService, scheduleAppointmentService } from "../services/appointmentsServices";
import { getUserByIdService } from "../services/userServices";


export const getAppointmentsController = (req: Request, res: Response) => {
  try {
      const appointments = getAppointmentsService()
      res.status(200).json({ data:[appointments], message: "All appointments obtained successfully" });
    } catch (error) {
      res.status(401).json({ message: error instanceof Error ? error.message : "Unknown error" });
    }
}

export const getAppointmentDataController = async (req: Request<{id:string}>, res: Response) => {
  try {
    const appointment = getAppointmentDataService(Number(req.params.id))
    res.status(200).json({ data: appointment, message: `Appointment with ID ${req.params.id} obtained successfully` }); 
  } catch (error) {
    res.status(401).json({ message: error instanceof Error ? error.message : "Unknown error" });
  }   
}

export const scheduleAppointmentController = (req: Request< unknown, unknown, AppointmentDTO>, res: Response) => {
    try {
      scheduleAppointmentService(req.body)
      res.status(201).json({ message: "Appointment scheduled succesfully" });    
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unknown error"
      res.status(401).json({ message: message });
    }
}

export const cancelAppointmentController = (req: Request<{id:string}>, res: Response) => {
  try {
    const appointment = getAppointmentDataService(Number(req.params.id))
    cancelAppointmentService(Number(req.params.id))
    res.status(200).json({data:appointment, message: "Appointment cancelled successfully" });
  } catch (error) {
    res.status(401).json({ message: error instanceof Error ? error.message : "Unknown error" });
  }
  
}