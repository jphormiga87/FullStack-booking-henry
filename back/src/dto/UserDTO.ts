import { Appointment } from "../entities/AppointmentEntity"

export interface UserDTO {
    first_name: string,
    last_name: string,
    email: string,
    birthdate: Date,
    CC: number,
    username: string,
    password: string
}

export interface UserResponseDTO {
    first_name: string,
    last_name: string,
    email: string,
    appointments: Appointment[]
}