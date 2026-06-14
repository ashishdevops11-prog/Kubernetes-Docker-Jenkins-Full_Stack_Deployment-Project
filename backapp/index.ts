import 'reflect-metadata'
import express, { type Request,type Response,type NextFunction } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { AppDataSource } from './Config/db.ts' 

// Import routes
import signUp from './Resource/Login/SignUp.ts'
import userDashboard from './Resource/User_Routes/Dashboard.ts'
import Authenticate from './Resource/Authenticate/Authenticate.ts'
import dishRoutes from './Resource/Restaurant_Routes/Dish.ts'
import userDishRoutes from './Resource/User_Routes/Dish.ts'
import userOrderRoutes from './Resource/User_Routes/Order.ts'
import orderDetails from './Resource/Common/OrderDetails.ts'
import orderUpdate from './Resource/Restaurant_Routes/Order.ts'

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

//routes
app.use('/', signUp)
app.use('/user', userDashboard)
app.use('/restaurant', dishRoutes)
app.use('/user', userDishRoutes)
app.use('/user', userOrderRoutes)
app.use('/', orderDetails)
app.use('/restaurant', orderUpdate)

const PORT = Number(process.env.PORT) || 5000;

AppDataSource.initialize()
  .then(() => {
    console.log('Data Source has been initialized!');

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error during Data Source initialization:', err);
  });
