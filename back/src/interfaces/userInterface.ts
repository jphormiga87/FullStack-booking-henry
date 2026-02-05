// import { Band } from "./bandInterface";
// import { Credentials } from "./credentialsInterface";
import { Status } from "../enm/statusEnm";

export interface User {
    id: number,
    first_name: string,
    last_name: string,
    email: string,
    birthdate: Date,
    CC: number,
    //bands: Band [],
    credentialsId: number,
    status: Status,
    //activeSince: Date,
}