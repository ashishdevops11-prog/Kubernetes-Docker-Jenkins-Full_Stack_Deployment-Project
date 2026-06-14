import Express, {type Response, type Request } from "express";
import Authenticate from "../Authenticate/Authenticate.ts";
import { AppDataSource } from "../../Config/db.ts";
import { Users, UserRole } from "../../Entity/Users.ts";
const router = Express.Router();
router.use(Authenticate("USER")); // Apply authentication middleware to all routes in this router
router.get('/dashboard', async (req: Request, res: Response) => {
    const userRepository = AppDataSource.getRepository(Users);
    const restaurants = await userRepository.findBy({ role: UserRole.RESTAURANT });
    console.log(restaurants)
    res.status(200).json({restaurants: restaurants});
});

export default router;