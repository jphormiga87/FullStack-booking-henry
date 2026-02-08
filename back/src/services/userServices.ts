import { UserModel } from "../config/dataSource";
import { CredentialsDTO, NewCredentialsDTO } from "../dto/CredentialsDTO";
import { UserDTO, UserResponseDTO } from "../dto/UserDTO";
import { User } from "../entities/UserEntity";
import { createCredentialsService, validateUsername } from "./credentialsServices";

export const getUsersService = async () => {
  const users = await UserModel.find({
    relations:{
      appointments: true
    }
  })
  return users
}

export const getUserByIdService = async (id:number): Promise<UserResponseDTO>  => {
  const userFound = await UserModel.findOneBy({
    id
  })
  if(!userFound) throw Error (`user with ID:${id} doesn't exist`)
    return {
      first_name: userFound?.first_name,
      last_name: userFound?.last_name,
      email: userFound?.email
    }
}

export const registerUserService = async (newUserData: UserDTO): Promise <User> => {
  if(await validateUsername(newUserData.username)) throw Error ("username already exists")
  const newUser = {
  first_name: newUserData.first_name,
  last_name: newUserData.last_name,
  email: newUserData.email,
  birthdate: newUserData.birthdate,
  CC: newUserData.CC,
  }  
  const createdUser = UserModel.create(newUser)
  const result = await UserModel.save(createdUser)

  const newCredentials: NewCredentialsDTO = {
    user: createdUser,
    username: newUserData.username,
    password: newUserData.password,
  }
  await createCredentialsService(newCredentials)
  return result
}

// export const loginUserService = () => {
//   // Lógica para el login del usuario
//   console.log("Servicio para el login del usuario");
// }



