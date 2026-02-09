import { AppDataSource } from "../config/dataSource";
import { CredentialsDTO } from "../dto/CredentialsDTO";
import { Credentials } from "../entities/CredentialsEntity";

const CredentialsRepository = AppDataSource.getRepository(Credentials).extend({
    usernameExists: async function (username: string): Promise <boolean> {
        const found = await this.findOneBy({username})
        return !!found
    },

    findByUsername: async function (username: string): Promise <Credentials> {
        const found = await CredentialsRepository.findOneBy({username})
        if (!found) throw Error (`user with username ${username} does not exist`)
        return found
    }
})

export default CredentialsRepository