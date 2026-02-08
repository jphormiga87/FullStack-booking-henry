import { CredentialsModel, UserModel } from "../config/dataSource"
import { CredentialsDTO, NewCredentialsDTO } from "../dto/CredentialsDTO"
import { Credentials } from "../entities/CredentialsEntity"


const crypPass = async (text: string): Promise<string> => {
  const encoder = new TextEncoder()
  const data = encoder.encode(text)
  const hash = await crypto.subtle.digest("SHA-256", data)
  const hashArray = Array.from(new Uint8Array(hash))
  const hashHex = hashArray.map(b => b.toString(16).padStart(2,"0")).join("")
  return hashHex
}

export const validateUsername = async (username: string): Promise<boolean> =>  {
  const credentialsFound: Credentials | null = await CredentialsModel.findOneBy({username})
  if (credentialsFound){
    return true
  } else {
    return false
  }
}

export const createCredentialsService = async (newCredentialsData: NewCredentialsDTO) => {
  if(await validateUsername(newCredentialsData.username)) throw Error ("Username already exists")

   const newCredentials: Credentials = CredentialsModel.create(newCredentialsData)
   newCredentials.password = await crypPass(newCredentials.password)
   await CredentialsModel.save(newCredentials)

   const user = await UserModel.findOneBy({
    id: newCredentialsData.user.id
   })

   if(user){
    user.credentials = newCredentials
    await UserModel.save(user)
   } else {
    throw Error (`user with ID:${newCredentialsData.user.id} doesn't exist`)
   }
  
}

// export const validateCredentialsService = async (credentialsData: CredentialsDTO): Promise <number> => {
// falta esta función
// }
