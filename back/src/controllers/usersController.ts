import { Request, Response } from "express";
import { UserDTO } from "../dto/UserDTO";
import { CredentialsDTO } from "../dto/CredentialsDTO";
import {
  getUserByIdService,
  getUsersService,
  loginUserService,
  registerUserService,
} from "../services/userServices";
import { PostgresError } from "../interfaces/errorInterface";
import { validateCredentialsService } from "../services/credentialsServices";

export const getUsersController = async (req: Request, res: Response) => {
  try {
    const users = await getUsersService();
    if (users.length > 0) {
      res
        .status(200)
        .json({ data: [users], msg: "Users obtained successfully" });
    } else {
      res.status(404).json({ msg: "No users found" });
    }
  } catch (error) {
    res.status(500).json({
      msg:
        error instanceof Error
          ? error.message
          : "Unknown error when trying to get users",
    });
  }
};

export const getUserByIdController = async (
  req: Request<{ id: string }>,
  res: Response,
) => {
  try {
    const user = await getUserByIdService(Number(req.params.id));
    res.status(200).json({
      data: user,
      msg: `User with ID: ${req.params.id} obtained successfully`,
    });
  } catch (error) {
    res.status(404).json({
      msg:
        error instanceof Error
          ? error.message
          : "Unknown error when trying to get user",
    });
  }
};

export const registerUserController = async (
  req: Request<unknown, unknown, UserDTO>,
  res: Response,
) => {
  try {
    await registerUserService(req.body);
    res.status(201).json({ msg: "User created succesfully" });
  } catch (error) {
    const nuevoError = error as PostgresError;
    res.status(400).json({
      msg: nuevoError.detail
        ? nuevoError.detail
        : nuevoError instanceof Error
          ? nuevoError.message
          : "Unknown error when trying to register user",
    });
  }
};

export const loginUserController = async (
  req: Request<unknown, unknown, CredentialsDTO>,
  res: Response,
) => {
  try {
    const loginData = req.body;
    const userFound = await loginUserService(loginData);
    res.status(200).json({ login: true, user: userFound });
  } catch (error) {
    res.status(400).json({
      msg:
        error instanceof Error
          ? error.message
          : "Unknown error when trying to login user",
    });
  }
};
