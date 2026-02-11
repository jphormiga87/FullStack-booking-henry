import { AppDataSource } from "../config/dataSource";
import { User } from "../entities/UserEntity";

const UserRepository = AppDataSource.getRepository(User).extend({
    findById: async function (id: number) {
        const user = await this.findOne({
        where: { id },
        relations: ["appointments"]
        })
        if (!user) throw Error ("User doesn't exist")
        return user
    }
})

export default UserRepository