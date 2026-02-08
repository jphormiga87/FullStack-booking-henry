import { AppointmentDTO, AppointmentResponseDTO } from "../dto/AppointmentDTO";
import { getUserByIdService } from "./userServices";
import { UserDTO, UserResponseDTO } from "../dto/UserDTO";
import { AppointmentsModel, UserModel } from "../config/dataSource";
import { Appointment } from "../entities/AppointmentEntity";
import { Status } from "../enm/statusEnm";

export const getAppointmentsService = async () => {
    const appointments = await AppointmentsModel.find()
    return appointments
}

export const getAppointmentDataService = async (id: number): Promise <Appointment> => {
    const appointmentFound = await AppointmentsModel.findOneBy({
        id
    })
    if (!appointmentFound) throw new Error (`Appointment ID: ${id} does not exist`)
    return appointmentFound
}

export const scheduleAppointmentService = async (appointmentData: AppointmentDTO) => {
  const user = await UserModel.findOneBy({ id: appointmentData.userId });
  if (!user) throw new Error(`User with ID:${appointmentData.userId} not found`);

  const newAppointment = AppointmentsModel.create({
    ...appointmentData,
    reservedBy: user,
  });

  return await AppointmentsModel.save(newAppointment);
}


export const cancelAppointmentService = async (id: number) => {
    const appointmentToCancel = await AppointmentsModel.findOneBy({
        id
    })
    if(!appointmentToCancel){
        throw new Error (`The appointment with ID: ${id} does not exist`)
    } else {
        appointmentToCancel.status = Status.cancelled;
        const result = await AppointmentsModel.save(appointmentToCancel)
        return result
    }
}