import { Entity, PrimaryGeneratedColumn, Column} from "typeorm";

export enum OrderStatus {
    PENDING = 'PENDING',
    CONFIRMEDBYRESTAURANT = 'CONFIRMEDBYRESTAURANT',
    REJECTEDBYRESTAURANT = 'REJECTEDBYRESTAURANT',
    PREPARING = 'PREPARING',
    OUTFORDELIVERY = 'OUTFORDELIVERY',
    DELIVERED = 'DELIVERED',
    CANCELLED = 'CANCELLED'
}

@Entity({ name: 'orders', synchronize: true })
export class Orders {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({type: 'int', nullable: false})
    userId!: number;

    @Column({type: 'int', nullable: false})
    restaurantId!: number;

    @Column({type: 'json', nullable: false})
    dishes!: { id: number, quantity: number }[];

    @Column({type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
    createdAt!: Date;

    @Column({type: 'enum', enum: OrderStatus, default: OrderStatus.PENDING})
    status!: OrderStatus;
}

