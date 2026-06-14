import Express, {type Response, type Request } from "express";
import Authenticate from "../Authenticate/Authenticate.ts";
import { AppDataSource } from "../../Config/db.ts";
import { Dishes } from "../../Entity/Dishes.ts";
import { UserRole } from "../../Entity/Users.ts";
const router = Express.Router();
router.use(Authenticate("USER")); // Apply authentication middleware to all routes in this router
router.get('/restaurant/:id/dishes', async (req: Request, res: Response) => {
    const dishRepository = AppDataSource.getRepository(Dishes);
    const dishes = await dishRepository.findBy({ restaurantId: Number(req.params.id) });
    res.status(200).json({dishes: dishes});
});


export default router;