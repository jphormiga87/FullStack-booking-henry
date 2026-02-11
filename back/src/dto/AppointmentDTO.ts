//import { Band } from "./bandInterface";

import { UserResponseDTO } from "./UserDTO";


export interface AppointmentDTO {
    date: string,
    time: string,
    userId: number,
}

export interface AppointmentResponseDTO {
    date: Date,
    time: string,
    reservedBy: string,
}