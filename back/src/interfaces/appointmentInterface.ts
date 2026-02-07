import { Status } from "../enm/statusEnm";


export interface Appointment {
    id: number,
    date: Date,
    time: string,
    //band: Band,
    reservedBy: number,
    status: Status,
}