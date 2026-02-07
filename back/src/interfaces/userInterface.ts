import { Status } from "../enm/statusEnm";

export interface User {
    id: number,
    first_name: string,
    last_name: string,
    email: string,
    birthdate: Date,
    CC: number,
    credentialsId: number,
    status: Status,
}