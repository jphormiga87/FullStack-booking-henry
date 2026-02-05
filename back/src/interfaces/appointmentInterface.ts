import { Status } from "../enm/statusEnm";
//import { Band } from "./bandInterface";
//import { User } from "./userInterface";

export interface Appointment {
    id: number,
    date: Date,
    time: string,
    //band: Band,
    reservedBy: number,
    status: Status,
}