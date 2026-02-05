import { Request, Response } from "express";
import { UserDTO } from "../dto/UserDTO";
import { CredentialsDTO } from "../dto/CredentialsDTO";

export const getUsersController = async (req: Request, res: Response) => {
  try {
    res.status(200).json({ data:[], message: "Usuarios obtenidos exitosamente" });
  } catch (error) {
    res.status(500).json({ message: "Error al obtener los usuarios" });
  }
  
}

export const getUserByIdController = async (req: Request <{id:string}>, res: Response) => {
  try {
    res.status(200).json({data:{}, message: `Usuario con ID ${req.params.id} obtenido exitosamente` });
  } catch (error) {
    res.status(500).json({ message: "Error al obtener el usuario por ID" });
  }
  
}

export const registerUserController = async (req: Request< unknown, unknown, UserDTO>, res: Response) => {
  //Tomar los datos del body de la request
  //llamar a la función correspondiente del servicio de usuarios para la creación del nuevo usuario
  //pedirle al servicio de credencial que cree username y password
  try {
    res.status(201).json({ message: "Usuario registrado exitosamente" });    
  } catch (error) {
    res.status(500).json({ message: "Error al registrar el usuario" });
  }
}

export const loginUserController = async (req: Request< unknown, unknown, CredentialsDTO>, res: Response) => {
    
    try {
      res.status(200).json({ message: "Usuario logueado exitosamente" });
    } catch (error) {
      res.status(500).json({ message: "Error al loguear el usuario" });
    }
}
