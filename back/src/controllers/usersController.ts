import { Request, Response } from "express";
import { UserDTO } from "../dto/UserDTO";
import { CredentialsDTO } from "../dto/CredentialsDTO";
import { getUserByIdService, getUsersService, registerUserService } from "../services/userServices";

export const getUsersController = async (req: Request, res: Response) => {
  try {
    const users = getUsersService()
    res.status(200).json({ data:[users], message: "Usuarios obtenidos exitosamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al obtener los usuarios" });
  }
  
}

export const getUserByIdController = async (req: Request <{id:string}>, res: Response) => {
  try {
    const user = getUserByIdService(Number(req.params.id))
    res.status(200).json({data:user, message: `Usuario con ID ${req.params.id} obtenido exitosamente` });
  } catch (error) {
    res.status(401).json({ message: error instanceof Error ? error.message : "Unknown error" });
  } 
}

export const registerUserController = async (req: Request< unknown, unknown, UserDTO>, res: Response) => {

  try {
    await registerUserService(req.body)
    res.status(201).json({ message: "Usuario registrado exitosamente" });    
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error desconocido"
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
