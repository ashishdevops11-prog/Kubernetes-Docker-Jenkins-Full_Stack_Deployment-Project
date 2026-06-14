import { type Request, type Response } from 'express';
import jsonwebtoken from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

function Authenticate(requestedRoles: string[]) {
    return (req: Request, res: Response, next: Function) => {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return res.status(401).json({ message: 'Authorization header missing' });
        }else{
            const token = authHeader.split(' ')[0];
            if(!token){
                return res.status(401).json({ message: 'Token missing' });
            }else{
                jsonwebtoken.verify(token, process.env.SECRET_KEY || 'mysecretsey', (err: any, decoded: any) => {
                    if (err) {
                        return res.status(401).json({ message: 'Invalid or expired token' });
                    }else{
                        if (!requestedRoles.includes(decoded.role)) {
                        return res.status(403).json({ message: 'In  sufficient permissions' });
                        }else{
                            req.headers.userId = decoded.userId; // Store user ID in request headers for later use
                            next();
                        }
                    }
                }
                );
            }
        }
    };
}



export default Authenticate;