import Express, { type Request, type Response } from "express";
import Authenticate from "../Authenticate/Authenticate.ts";
import { AppDataSource } from "../../Config/db.ts";
import { Dishes } from "../../Entity/Dishes.ts";

const router = Express.Router();

router.use(Authenticate("RESTAURANT")); // Apply authentication middleware to all routes in this router

router.post('/dish', async (req, res) => {
    const { name, description, price, origin } = req.body; 
    if(!name || !description || !price || !origin){
        return res.status(400).json({ message: 'All fields are required' });
    }
    try {
        const dishRepository = AppDataSource.getRepository(Dishes)
        const newDish = new Dishes();
        newDish.name = name;
        newDish.description = description;
        newDish.price = price;
        newDish.origin = origin;
        newDish.restaurantId = Number(req.headers.userId); // Assuming req.userId is set by the Authenticate middleware
        await dishRepository.save(newDish);

        res.json({ message: 'Dish added successfully!' });
    } catch (error) {
        console.error('Error adding dish:', error);
        res.status(500).json({ message: 'An error occurred while adding the dish.' });
    }
});

router.get('/dish', async (req, res) => {
    try {
        const dishRepository = AppDataSource.getRepository(Dishes);
        const dishes = await dishRepository.findBy({ restaurantId: Number(req.headers.userId) }); // Assuming req.userId is set by the Authenticate middleware
        res.status(200).json(dishes);
    } catch (error) {
        console.error('Error fetching dishes:', error);
        res.status(500).json({ message: 'An error occurred while fetching the dishes.' });
    }
});

export default router;