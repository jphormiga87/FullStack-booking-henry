import { EntityManager } from "typeorm";
import { CredentialsDTO, NewCredentialsDTO } from "../dto/CredentialsDTO";
import { Credentials } from "../entities/CredentialsEntity";
import CredentialsRepository from "../repositories/CredentialsRepository";
import UserRepository from "../repositories/UsersRepository";
import { User } from "../entities/UserEntity";

const crypPass = async (text: string): Promise<string> => {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hash = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hash));
  const hashHex = hashArray
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return hashHex;
};

export const createCredentialsService = async (
  newCredentialsData: NewCredentialsDTO,
  manager: EntityManager,
) => {
  const credentialsRepo = manager.getRepository(Credentials);
  const usersRepo = manager.getRepository(User);

  if (
    await credentialsRepo.findOneBy({ username: newCredentialsData.username })
  )
    throw Error("username already exists");

  const newCredentials: Credentials =
    credentialsRepo.create(newCredentialsData);
  newCredentials.password = await crypPass(newCredentials.password);
  await credentialsRepo.save(newCredentials);

  const user = await usersRepo.findOneBy({ id: newCredentialsData.user.id });
  if (!user) throw Error("User not found when creating credentials");
  user.credentials = newCredentials;
  await usersRepo.save(user);
};

export const validateCredentialsService = async (
  credentialsData: CredentialsDTO,
): Promise<number> => {
  const found: Credentials = await CredentialsRepository.findByUsername(
    credentialsData.username,
  );
  const passHash: string = await crypPass(credentialsData.password);
  if (found.password !== passHash) throw Error(`incorrect password`);
  return found.id;
};
