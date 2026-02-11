import { AppDataSource } from "../config/dataSource";
import { CredentialsDTO, NewCredentialsDTO } from "../dto/CredentialsDTO";
import { UserDTO, UserResponseDTO } from "../dto/UserDTO";
import { User } from "../entities/UserEntity";
import UserRepository from "../repositories/UsersRepository";
import { createCredentialsService, validateCredentialsService } from "./credentialsServices";

export const getUsersService = async (): Promise <User[]> => {
  const users = await UserRepository.find({
    relations:{
      appointments: true
    }
  })
  return users
}

export const getUserByIdService = async (id:number): Promise<UserResponseDTO>  => {
  const userFound = await UserRepository.findById(id)
    return {
      first_name: userFound.first_name,
      last_name: userFound.last_name,
      email: userFound.email,
      appointments: userFound.appointments
    }
}

export const registerUserService = async (newUserData: UserDTO): Promise <User | void> => {
  const queryRunner = AppDataSource.createQueryRunner()
  await queryRunner.connect()
  try {
    await queryRunner.startTransaction()   
    const newUser = {
    first_name: newUserData.first_name,
    last_name: newUserData.last_name,
    email: newUserData.email,
    birthdate: newUserData.birthdate,
    CC: newUserData.CC,
    }  
    const createdUser = UserRepository.create(newUser)
    const result = await queryRunner.manager.save(createdUser)
  
    const newCredentials: NewCredentialsDTO = {
      user: createdUser,
      username: newUserData.username,
      password: newUserData.password,
    }
    await createCredentialsService(newCredentials, queryRunner.manager)
    await queryRunner.commitTransaction()
    return UserRepository.findById(result.id)
  } catch (error) {
    await queryRunner.rollbackTransaction()
    throw error
  } finally {
    await queryRunner.release()
  }
}

export const loginUserService = async (loginData:CredentialsDTO): Promise <User> => {
  const credId = await validateCredentialsService(loginData)
  const user = await UserRepository.findOne({ 
    where:{
      credentials: {
        id: credId
      }
    }
  })
  if (!user) throw Error ("User doesn't exist")
  return user
}
