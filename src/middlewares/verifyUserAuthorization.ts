import {Request, Response, NextFunction} from "express"
import { AppError } from "@/utils/AppError.js"

function verifyUserAuthorization(role: string[]) {
    return (req:Request, res:Response, next:NextFunction) => {
        if(!req.user){
            throw new AppError("Unauthorization", 401)
        }

        if(!role.includes(req.user.role)){
            throw new AppError("Unauthorization", 401)
        }

        return next()
    }
}

export {verifyUserAuthorization}