import { AppDataSource } from "../config/dataSource";
import { AppointmentDTO } from "../dto/AppointmentDTO";
import { Status } from "../enm/statusEnm";
import { Appointment } from "../entities/AppointmentEntity";
import UserRepository from "./UsersRepository";

const AppointmentsRepository = AppDataSource.getRepository(Appointment).extend({
    findById: async function (id: number) {
        const app = await this.findOneBy({id})
        if (!app) throw Error ("Appointment doesn't exist")
        return app
    },
    isValid: async function (date: string, time: string) {      
        if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/.test(date)) throw new Error("Date must include timezone offset")
        const base = new Date(date)
        if (Number.isNaN(base.getTime())) throw new Error ("Invalid date")
        if (!/^\d{2}:\d{2}$/.test(time)) throw new Error("Invalid time format")

        //como es una sala de ensayos, tiene disponibilidad de lunes a domingo de 10AM a 10PM, que el último ensayo sea de 10 a 12PM.
        const day = date.slice(0,10)
        const offset = date.slice(-6)
        const iso = `${day}T${time}:00${offset}`
        const completeDate = new Date(iso)
        if (Number.isNaN(completeDate.getTime())) throw new Error ("Invalid time")
        if (completeDate <= new Date()) throw new Error ("Date must be in the future")
        
        const [hh, mm] = time.split(":").map(Number);
        if (Number.isNaN(hh) || Number.isNaN(mm)) throw new Error("Invalid time, cannot include letters");

        const minutes = hh * 60 + mm;
        const min = 10 * 60; // 10:00
        const max = 22 * 60; // 22:00
        if (minutes < min || minutes > max) throw new Error("Time must be between 10:00 and 22:00");
    },
    alreadyScheduled: async function (appData: AppointmentDTO) {
        const date = new Date (appData.date)
        const app = await this.findOneBy({
                reservedBy: {id: appData.userId}, 
                date, 
                time: appData.time,
                status: Status.active
            })
        if (app) throw Error ("Appointment already created by user")
    }
})

export default AppointmentsRepository