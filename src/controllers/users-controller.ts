import { Request, Response, NextFunction } from "express"
import { prisma } from "@/database/prisma.js"
import { AppError } from "@/utils/AppError.js"
import { hash } from "bcrypt"
import { z } from "zod"

class UsersContrroller {
    async create(req: Request, res: Response, next: NextFunction) {
        const bodySchema = z.object({
            name: z.string().trim().min(2),
            email: z.string().email(),
            password: z.string().min(6),

        })

        const { name, email, password } = bodySchema.parse(req.body)



        const userWithSameEmail = await prisma.user.findFirst({ where: { email } })

        if (userWithSameEmail) {
            throw new AppError("User wuth same email already exists")
        }

        const hashedPassword = await hash(password, 8)

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
            }
        })

        const { password: _, ...userWithoutPassword } = user

        return res.status(201).json(userWithoutPassword)
    }


}
export { UsersContrroller }