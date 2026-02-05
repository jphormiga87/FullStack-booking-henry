import { UserDTO } from "../dto/UserDTO";
import { User } from "../interfaces/userInterface";

let users: User[] = [];

export const getUsersService = async () => {
  // Lógica para obtener todos los usuarios
  try {
     return users;
  } catch (error) {
    console.log("Error. Could not obtain users:", error);
  }
}

export const getUserByIdService = async (id:number) => {
    try {
        return users.find(user => user.id === id);
    } catch (error) {
        console.log("Error. Could not obtain user by ID:", error);
    }
}

export const registerUserService = (newUserData: UserDTO) => {
const {first_name, last_name, birthdate, email, CC } = newUserData;
}

// export const loginUserService = () => {
//   // Lógica para el login del usuario
//   console.log("Servicio para el login del usuario");
// }



// Implementar una función que pueda crear un nuevo usuario dentro del arreglo PERO ten en cuenta que al momento de crear el usuario, debe crear su correspondiente par de credenciales llamando a la función correspondiente del servicio de credenciales. Al recibir de esta función el id de las credenciales, debe guardar el dato en la propiedad credentialsId.
