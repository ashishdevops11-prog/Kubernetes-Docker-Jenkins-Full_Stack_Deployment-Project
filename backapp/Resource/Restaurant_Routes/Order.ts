import Express, { type Request, type Response } from "express";
import Authenticate from "../Authenticate/Authenticate.ts";
import { AppDataSource } from "../../Config/db.ts";
import { Orders, OrderStatus } from "../../Entity/Orders.ts";

const router = Express.Router();

router.use(Authenticate("RESTAURANT")); // Apply authentication middleware to all routes in this router

router.put('/order/:id', async (req, res) => {
    const orderId = Number(req.params.id);
    const { status } = req.body;
    if (!status) {
        return res.status(400).json({ message: 'Status is required' });
    }
    try {
        const orderRepository = AppDataSource.getRepository(Orders);
        const order = await orderRepository.findOneBy({ id: orderId, restaurantId: Number(req.headers.userId) }); // Ensure the order belongs to the restaurant
        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }
        if(!Object.values(OrderStatus).includes(status as OrderStatus)){
            return res.status(400).json({ message: 'Invalid order status' });
        }
        if(order.status!=="PENDING" && status in [OrderStatus.CONFIRMEDBYRESTAURANT, OrderStatus.REJECTEDBYRESTAURANT]){
            return res.status(400).json({ message: 'Only pending orders can be updated' });
        }
        if(order.status!=="CONFIRMEDBYRESTAURANT" && status in [OrderStatus.PREPARING]){
            return res.status(400).json({ message: 'Only confirmed orders can be updated to preparing' });
        }
        order.status = OrderStatus[status as keyof typeof OrderStatus]; // Update the order status
        await orderRepository.save(order);

        res.json({ message: 'Order status updated successfully!' });
    } catch (error) {
        console.error('Error updating order status:', error);
        res.status(500).json({ message: 'An error occurred while updating the order status.' });
    }
});

export default router;