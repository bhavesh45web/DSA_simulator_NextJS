import jwt from "jsonwebtoken";

const JWT_SECRET= process.env.JWT_SECRET as string;

export const AuthUser = {userId: String, username: String}

export async function verifyToken(token: string | undefined) {
    if(!token) return null;

    try {
        return jwt.verify(token, JWT_SECRET);
    } catch{
        return null;
    }


}