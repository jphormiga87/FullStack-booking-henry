import { User } from "./userInterface";
import { Instrument } from "./instrumentInterface";
import { Status } from "../enm/statusEnm";


export interface Band {
    id: number,
    name: string,
    genre: string,
    members: User [],
    instruments: Instrument [],
    status: Status;
}
