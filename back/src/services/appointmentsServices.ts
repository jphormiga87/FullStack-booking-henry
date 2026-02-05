// // GET /appointments => Obtener el listado de todos los turnos de todos los usuarios.

import { Appointment } from "../interfaces/appointmentInterface";
import { AppointmentDTO, AppointmentResponseDTO } from "../dto/AppointmentDTO";
import { Status } from "../enm/statusEnm";
import { getUserByIdService } from "./userServices";
import { UserDTO, UserResponseDTO } from "../dto/UserDTO";

let appointments: Appointment[] = [];
let id: number = 0;

export const getAppointmentsService = (): AppointmentResponseDTO[]  => {
    return appointments.map( appointment => {
        return {
        date: appointment.date,
        time: appointment.time,
        reservedBy: `${getUserByIdService(appointment.reservedBy).first_name} ${getUserByIdService(appointment.reservedBy).last_name}` 
        }
    });
}

export const getAppointmentDataService =  (id: number): AppointmentResponseDTO => {
    const appointmentFound: Appointment | undefined = appointments.find(appointment => appointment.id === id);  
    if (!appointmentFound) throw new Error (`Appointment ID: ${id} does not exist`)
        const user: UserResponseDTO = getUserByIdService(appointmentFound.reservedBy)
    return {
        date: appointmentFound.date,
        time: appointmentFound.time,
        reservedBy: `${user.first_name} ${user.last_name}`
    };
 
}

export const scheduleAppointmentService = (appointmentData: AppointmentDTO) => {
   getUserByIdService(appointmentData.userId)
    // const user: UserResponseDTO = getUserByIdService(appointmentData.userId)
    // if(!user) throw Error ("User does not exist")
    const newAppointment: Appointment = {
    id: ++id,
    date: appointmentData.date,
    time: appointmentData.time,
    reservedBy: appointmentData.userId,
    status: Status.active
  }
  appointments.push(newAppointment)
}

export const cancelAppointmentService = (id: number) => {
    let appointmentToCancel: Appointment | undefined = appointments.find( appointment => appointment.id === id); 
    if(!appointmentToCancel){
        throw new Error ("The appointment does not exist")
    } else {
        appointmentToCancel.status = Status.cancelled;
    }
}