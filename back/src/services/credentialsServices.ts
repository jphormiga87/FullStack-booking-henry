import { Credentials } from "../interfaces/credentialsInterface"

let credentials: Credentials[] = [];
let id=0;

// Implementar una función que reciba username y password y cree un nuevo par de credenciales con estos datos. Debe retornar el ID del par de credenciales creado.
export const createCredentialsService = (username:string ,password:string) => {
    const newCredential: Credentials = {
        id: ++id,
        username,
        password
    };
    credentials.push(newCredential);
    return newCredential.id;
}

export const validateCredentialsService = (username:string, password:string): number | null => {
   const credFound = credentials.find(
    cred => cred.username === username
  );
  if (!credFound) {
    console.log('Error. Username does not exist.');
    return null;
  }

  if (credFound.password !== password) {
    console.log('Error. Incorrect password.');
    return null;
  }

  return credFound.id;
}
