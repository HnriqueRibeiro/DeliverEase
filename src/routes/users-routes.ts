import { Router } from "express"
import { UsersContrroller } from "@/controllers/users-controller.js"

const usersContrroller = new UsersContrroller()
const usersRouters = Router()


usersRouters.post("/", usersContrroller.create)
export{usersRouters}