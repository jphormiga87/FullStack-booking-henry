import { Request, Response } from "express";

export const getUsersController = async (req: Request, res: Response) => {
  // Lógica para obtener todos los usuarios
  // GET /users => Obtener el listado de todos los usuarios.
  res.status(200).json({ message: "Usuarios obtenidos exitosamente" });
  console.log("Controlador para obtener todos los usuarios");
}

export const getUserByIdController = async (req: Request, res: Response) => {
  // Lógica para obtener un usuario por ID
  // GET /users/:id => Obtener el detalle de un usuario específico.
  res.status(200).json({ message: `Usuario con ID ${req.params.id} obtenido exitosamente` });
  console.log("Controlador para obtener un usuario por ID");
}

export const registerUserController = async (req: Request, res: Response) => {
  // Lógica para registrar un nuevo usuario
  // POST /users/register => Registro de un nuevo usuario.
  res.status(201).json({ message: "Usuario registrado exitosamente" });
  console.log("Controlador para registrar un nuevo usuario");
}

export const loginUserController = async (req: Request, res: Response) => {
  // Lógica para el login del usuario
  // POST /users/login => Login del usuario a la aplicación.
  res.status(200).json({ message: "Usuario logueado exitosamente" });
  console.log("Controlador para el login del usuario");
}