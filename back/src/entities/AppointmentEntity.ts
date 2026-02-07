import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { User } from "./UserEntity"
import { Status } from "../enm/statusEnm"
import { UserInfo } from "node:os"

@Entity({
    name: "appointments"
})
export class Appointment {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    date: Date
    
    @Column({
        length: 5
    })
    time: string
    
    //band: Band

    @ManyToOne(()=> User, user => user.appointments, {nullable: false})
    reservedBy: User
    
     @Column({
            length: 10, default: Status.active
        })
        status: Status

    @CreateDateColumn()
    activeSince: Date
    
    @UpdateDateColumn()
    lastUpdated: Date
}