import { UserDTO, UserResponseDTO } from "../dto/UserDTO";
import { Status } from "../enm/statusEnm";
import { User } from "../interfaces/userInterface";
import { createCredentialsService } from "./credentialsServices";

let users: User[] = [];
let id: number = 0;

export const getUsersService = ():UserResponseDTO[] => {
  return users.map( user => {
    return {
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email
    }
  });
}

export const getUserByIdService = (id:number): UserResponseDTO => {
  const userFound: User | undefined = users.find(user => user.id === id);
  if(!userFound) throw new Error (`Unable to find user with ID: ${id}`)
  return {
      first_name: userFound?.first_name ?? "",
      last_name: userFound?.last_name ?? "",
      email: userFound?.email ?? ""
    }
}

export const registerUserService = async (newUserData: UserDTO) => {
const newCredentialsID: number = await createCredentialsService (newUserData.username, newUserData.password);
const newUser: User = {
  id: ++id,
  first_name: newUserData.first_name,
  last_name: newUserData.last_name,
  email: newUserData.email,
  birthdate: newUserData.birthdate,
  CC: newUserData.CC,
  credentialsId: newCredentialsID,
  status: Status.active
}
users.push(newUser);
}

// export const loginUserService = () => {
//   // Lógica para el login del usuario
//   console.log("Servicio para el login del usuario");
// }



