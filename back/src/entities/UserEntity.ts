import { Column, CreateDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { Credentials } from "./CredentialsEntity"
import { Status } from "../enm/statusEnm"
import { Appointment } from "./AppointmentEntity"

@Entity({
    name: "users"
})
export class User {
    @PrimaryGeneratedColumn()
    id: number

    @Column({
        length: 20
    })
    first_name: string
    
    @Column({
        length: 20
    })
    last_name: string
    
    @Column({
        length: 100, unique: true
    })
    email: string

    @Column()
    birthdate: Date
    
    @Column({type: "integer", unique: true})
    CC: number
    
    //bands: Band []
    
    @OneToOne(()=> Credentials)
    @JoinColumn()
    credentials: Credentials

    @OneToMany( () => Appointment, appointment => appointment.reservedBy)
    appointments: Appointment[]

    
    @Column({
        length: 10, default: Status.active
    })
    status: Status
    
    @CreateDateColumn()
    activeSince: Date

    @UpdateDateColumn()
    lastUpdated: Date
}