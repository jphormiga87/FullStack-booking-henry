import { Column, CreateDateColumn, Entity, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "./UserEntity";

@Entity()
export class Credentials {
    @PrimaryGeneratedColumn()
    id: number

    @Column({
        unique: true
    })
    password: string
    
    @Column({
        unique: true
    })
    username: string

    @OneToOne(()=> User)
    user: User

    @CreateDateColumn()
    activeSince: Date
    
    @UpdateDateColumn()
    lastUpdated: Date
}