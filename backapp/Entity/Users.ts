import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

export enum UserRole {
    USER = 'USER',
    RESTAURANT = 'RESTAURANT',
}

@Entity({ name: 'users', synchronize: true })
export class Users {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({type: 'varchar', nullable: false})
    name!: string;

    @Column({type: 'varchar', unique: true, nullable: false})
    email!: string;

    @Column({type: 'varchar', nullable: false})
    password!: string;

    @Column({type: 'varchar', nullable: false})
    address!: string;

    @Column({ type: 'enum', enum: UserRole, default: UserRole.USER })
    role!: UserRole;
}