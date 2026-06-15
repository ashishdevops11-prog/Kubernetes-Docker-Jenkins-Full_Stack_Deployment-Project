import { DataSource } from "typeorm";
import { Users } from "../Entity/Users.ts";
import { Dishes } from "../Entity/Dishes.ts";
import { Orders } from "../Entity/Orders.ts";

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST || "postgres",
    port: Number(process.env.DB_PORT) || 5432,
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    database: process.env.DB_NAME || "foodies",
    synchronize: true,
    logging: false,
    entities: [Users, Dishes, Orders],
    migrations: [],
    subscribers: [],
});