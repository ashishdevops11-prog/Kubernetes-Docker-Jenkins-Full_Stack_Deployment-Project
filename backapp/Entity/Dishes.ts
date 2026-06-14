import { Entity, PrimaryGeneratedColumn, Column} from "typeorm";

@Entity({ name: 'dishes', synchronize: true })
export class Dishes {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({type: 'varchar', nullable: false})
    name!: string;

    @Column({type: 'varchar', nullable: false})
    description!: string;

    @Column({type: 'int', nullable: false})
    price!: number;

    @Column({type: 'varchar', nullable: false})
    origin!: string;

    @Column({type: 'int', nullable: false})
    restaurantId!: number;
}