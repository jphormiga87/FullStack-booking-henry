import { Credentials } from "../interfaces/credentialsInterface"

let credentials: Credentials[] = [];
let id: number = 0;

const crypPass = async (text: string): Promise<string> => {
  const encoder = new TextEncoder()
  const data = encoder.encode(text)
  const hash = await crypto.subtle.digest("SHA-256", data)
  const hashArray = Array.from(new Uint8Array(hash))
  const hashHex = hashArray.map(b => b.toString(16).padStart(2,"0")).join("")
  return hashHex
}

export const createCredentialsService = async (username:string ,password:string): Promise<number> => {
  const credFound: Credentials | undefined = credentials.find(cred => cred.username === username);

  if (credFound){
    throw new Error ("Unable to create credentials, username not available")
  } else {
    const newCredential: Credentials = {
      id: ++id,
      username,
      password: await crypPass (password)
    };
    credentials.push(newCredential);
    return newCredential.id;
  }
}

export const validateCredentialsService = async (username:string, password:string): Promise <number> => {
   const credFound: Credentials | undefined = credentials.find(cred => cred.username === username);
  if (credFound?.password === await crypPass(password)) return credFound.id;
  throw Error ("Credenciales incorrectas")
}
