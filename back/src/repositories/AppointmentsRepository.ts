import { AppDataSource } from "../config/dataSource";
import { Appointment } from "../entities/AppointmentEntity";

const AppointmentsRepository = AppDataSource.getRepository(Appointment).extend({
    findById: async function (id: number) {
        const app = await this.findOneBy({id})
        if (!app) throw Error ("Appointment doesn't exist")
        return app
    }
})

export default AppointmentsRepository