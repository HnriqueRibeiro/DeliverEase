import { Request, Response, NextFunction } from "express"
import jwt from "jsonwebtoken"

import { authConfig } from "@/configs/auth.js"
import { AppError } from "@/utils/AppError.js"

interface TokenPayload {
    role: string
    sub: string
}

function ensureAuthenticated(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader) {
            throw new Error("Token não informado")
        }

        const [, token] = authHeader.split(" ")

        const { role, sub: user_id } = jwt.verify(token, process.env.JWT_SECRET as string) as TokenPayload

        req.user = {
            id: user_id,
            role,
        }
        return next()


    } catch (error) {
        throw new AppError("Invalide JWT token", 401)
    }
}
export {ensureAuthenticated}