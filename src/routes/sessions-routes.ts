import {SessionsController} from "@/controllers/sessions-controller.js"
import {Router} from "express"
import { routes } from "./index.js"

const sessionsController = new SessionsController()

const sessionsRoutes = Router()

sessionsRoutes.post("/", sessionsController.create)
export{sessionsRoutes}