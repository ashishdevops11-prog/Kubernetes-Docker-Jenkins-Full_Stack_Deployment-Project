import express, { type Request, type Response } from 'express'
import { AppDataSource } from '../../Config/db.ts'
import { Users, UserRole } from '../../Entity/Users.ts'
import jsonwebtoken from 'jsonwebtoken'
import dotenv from 'dotenv'
import bcrypt from 'bcrypt'
dotenv.config();
import { Any } from 'typeorm';

const router = express.Router();

router.post('/signup', async (req: Request, res: Response) => {
    console.log('Received signup request with body:', req.body);
    const { name, email, password, address, role } = req.body;
    console.log(role)
    if (!name || !email || !password || !address || !role) {
        console.log('Missing fields in request body:', req.body);
        return res.status(400).json({ message: 'All fields are required' });
    }else{
        try {
            const userRepository = AppDataSource.getRepository(Users);
            const existingUser = await userRepository.findOne({ where: { email } });
            if (existingUser) {
                return res.status(400).json({ message: 'User with this email already exists' });
            }else{

                // Hash the password before saving (you can use bcrypt or any other hashing library)
                const hashedPassword = await bcrypt.hash(password, 10);
                    const newuser = new Users();
                    newuser.name = name; // Assuming you have a name field in the request body
                    newuser.email = email;
                    newuser.password = hashedPassword;
                    newuser.address = address;
                if(role == "USER"){                
                    newuser.role = UserRole.USER;
                }else if(role == "RESTAURANT"){
                    newuser.role = UserRole.RESTAURANT;
                }else{
                    return res.status(400).json({ message: 'Invalid user role' });
                }
                    await userRepository.save(newuser);
                    return res.status(201).json({ message: 'User created successfully' });
                }
            } catch (error) {
                console.error('Error during user registration:', error);
                return res.status(500).json({ message: 'Internal server error' });
            }
    }
});

router.post('/login', async (req: Request, res: Response) => {
    // Handle login logic here
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }else{
        try {
            const userRepository = AppDataSource.getRepository(Users);
            const user = await userRepository.findOne({ where: { email } });
            if (!user) {
                console.log('No user found with email:', email);
                return res.status(400).json({ message: 'Invalid email or password' });
            }
            // Compare the provided password with the stored hashed password (you can use bcrypt or any other hashing library)
            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                console.log('Password mismatch for user:', email);
                return res.status(400).json({ message: 'Invalid email or password' });
            }
            // Generate a JWT token for the authenticated user
            const token = jsonwebtoken.sign({ userId: user.id, email: user.email, role: user.role }, process.env.SECRET_KEY || 'mysecretkey', { expiresIn: '1h' });
            return res.status(200).json({ message: 'Login successful', token, role: user.role });
        } catch (error) {
            console.error('Error during login:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
    }
});


router.get('/', (req: Request, res: Response) => {
    res.send('Welcome to the SignUp route');
});

export default router;