import Express, {type Response, type Request } from "express";
import Authenticate from "./Authenticate.ts";
import { AppDataSource } from "../../Config/db.ts";
import { Dishes } from "../../Entity/Dishes.ts";
import { Orders } from "../../Entity/Orders.ts";
import { Users, UserRole } from "../../Entity/Users.ts";
const router = Express.Router();

router.get('/orders', Authenticate([UserRole.USER, UserRole.RESTAURANT]), async (req: Request, res: Response) => {
    const orderRepository = AppDataSource.getRepository(Orders);
    const userRepository = AppDataSource.getRepository(Users);
    const user = await userRepository.findOneBy({ id: Number(req.headers.userId) });
    if(user?.role == UserRole.USER){
        const orders = await orderRepository.findBy({ userId: req.headers.userId });
        return res.status(200).json({orders: orders})
    }else if(user?.role == UserRole.RESTAURANT){
        const orders = await orderRepository.findBy({ restaurantId: req.headers.userId });
        return res.status(200).json({orders: orders})
    }
});

router.get('/order/:id',Authenticate([UserRole.USER, UserRole.RESTAURANT]),async (req: Request, res: Response) => {
            const orderRepository = AppDataSource.getRepository(Orders);
            const userRepository = AppDataSource.getRepository(Users);
            const user = await userRepository.findOneBy({ id: Number(req.headers.userId) });
            const orderId = Number(req.params.id);
            if (isNaN(orderId)) {
                return res.status(400).json({
                    message: 'Invalid order id'
                });
            }
            let order;
            if (user?.role === UserRole.USER) {
                order = await orderRepository.findOneBy({
                    id: orderId,
                    userId: Number(req.headers.userId)
                });
            } else if (user?.role === UserRole.RESTAURANT) {
                order = await orderRepository.findOneBy({
                    id: orderId,
                    restaurantId: Number(req.headers.userId)
                });
            }
            if (!order) {
                return res.status(404).json({
                    message: 'Order not found'
                });
            }
            order.dishes = await Promise.all(
                order.dishes.map(async (dish) => {
                    const dishDetails = await AppDataSource.getRepository(Dishes).findOneBy({id: Number(dish.id)
                        });
                    return { ...dish, details: dishDetails };
                })
            );
            return res.status(200).json({ order: order });
        // } catch (error) {
        //     console.error(error);
        //     return res.status(500).json({
        //         message: 'Internal server error'
        //     });
        // }
    }
);
export default router;