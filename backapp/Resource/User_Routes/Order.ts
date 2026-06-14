import Express, {type Response, type Request } from "express";
import Authenticate from "../Authenticate/Authenticate.ts";
import { AppDataSource } from "../../Config/db.ts";
import { Dishes } from "../../Entity/Dishes.ts";
import { Orders } from "../../Entity/Orders.ts";
const router = Express.Router();
router.use(Authenticate("USER")); // Apply authentication middleware to all routes in this router
router.post('/restaurant/:id/orders', async (req: Request, res: Response) => {
    console.log('Received order request with body:', req.body); 
    const { dishes } = req.body; // Assuming the request body contains an array of dish IDs
    const orderRepository = AppDataSource.getRepository(Orders);
    const newOrder = new Orders();
    newOrder.userId = Number(req.headers.userId);
    newOrder.restaurantId = Number(req.params.id);
    newOrder.dishes = dishes.map((dish: { id: number, quantity: number }) => ({ id: dish.id, quantity: dish.quantity})); // Assuming a default quantity of 1 for each dish, you can modify this as needed
    await orderRepository.save(newOrder);
    const dishRepository = AppDataSource.getRepository(Dishes);
    res.status(200).json({dishes: dishes});
});

export default router;