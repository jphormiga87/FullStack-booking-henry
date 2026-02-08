import { User } from "../entities/UserEntity";

export interface CredentialsDTO {
    password: string,
    username: string,
}

export interface NewCredentialsDTO {
    user: User ,
    password: string,
    username: string,
}