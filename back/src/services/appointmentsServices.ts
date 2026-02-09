import { AppointmentDTO, AppointmentResponseDTO } from "../dto/AppointmentDTO";
import { AppDataSource } from "../config/dataSource";
import { Appointment } from "../entities/AppointmentEntity";
import { Status } from "../enm/statusEnm";
import AppointmentsRepository from "../repositories/AppointmentsRepository";
import UserRepository from "../repositories/UsersRepository";

export const getAppointmentsService = async () => {
    const appointments = await AppointmentsRepository.find()
    return appointments
}

export const getAppointmentDataService = async (id: number): Promise <Appointment> => {
    const appointmentFound = await AppointmentsRepository.findById(id)
    return appointmentFound
}

export const scheduleAppointmentService = async (appointmentData: AppointmentDTO) => {
  const queryRunner = AppDataSource.createQueryRunner()
  await queryRunner.connect()
  try {
    await queryRunner.startTransaction()
    const user = await UserRepository.findById(appointmentData.userId);
    const newAppointment = AppointmentsRepository.create({
    ...appointmentData,
    reservedBy: user,
    });
    const result = await queryRunner.manager.save(newAppointment);
    await queryRunner.commitTransaction()
    return result
  } catch (error) {
    await queryRunner.rollbackTransaction()
    throw Error ("scheduleAppointmentService transaction failed")
  } finally {
    await queryRunner.release()
  }
}


export const cancelAppointmentService = async (id: number) => {
    const appointmentToCancel = await AppointmentsRepository.findById(id)
    appointmentToCancel.status = Status.cancelled;
    const result = await AppointmentsRepository.save(appointmentToCancel)
    return result
}