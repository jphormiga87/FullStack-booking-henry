import { Request, Response } from "express";
import { UserDTO } from "../dto/UserDTO";
import { CredentialsDTO } from "../dto/CredentialsDTO";
import { getUserByIdService, getUsersService, registerUserService } from "../services/userServices";

export const getUsersController = async (req: Request, res: Response) => {
  try {
    const users = await getUsersService()
    res.status(200).json({ data:[users], message: "Users obtained successfully" });
  } catch (error) {
    res.status(500).json({ message: "Unable to obtain users" });
  }
  
}

export const getUserByIdController = async (req: Request <{id:string}>, res: Response) => {
  try {
    const user = await getUserByIdService(Number(req.params.id))
    res.status(200).json({data:user, message: `User with ID: ${req.params.id} obtained successfully` });
  } catch (error) {
    res.status(401).json({ message: error instanceof Error ? error.message : "Unknown error" });
  } 
}

export const registerUserController = async (req: Request< unknown, unknown, UserDTO>, res: Response) => {

  try {
    await registerUserService(req.body)
    res.status(201).json({ message: "User created succesfully" });    
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error"
    res.status(401).json({ message: message });
  }
}

export const loginUserController = async (req: Request< unknown, unknown, CredentialsDTO>, res: Response) => {
    
    try {
      res.status(200).json({ message: "Usuario logueado exitosamente" });
    } catch (error) {
      res.status(500).json({ message: "Error al loguear el usuario" });
    }
}
