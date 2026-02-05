//import { Band } from "./bandInterface";

import { UserResponseDTO } from "./UserDTO";


export interface AppointmentDTO {
    date: Date,
    time: string,
    userId: number,
    //band: Band;
}

export interface AppointmentResponseDTO {
    date: Date,
    time: string,
    reservedBy: string,
    //band: Band;
}