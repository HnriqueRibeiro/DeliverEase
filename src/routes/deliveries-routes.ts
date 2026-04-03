import { Router } from "express"
import { DeliveriesController } from "@/controllers/deliveries-controller.js"
import {ensureAuthenticated} from "@/middlewares/ensure-authenticated.js"
import { verifyUserAuthorization } from "@/middlewares/verifyUserAuthorization.js"
import {DeliveriesStatusController} from "@/controllers/deliveries-status-controller.js"

const deliveriesController = new DeliveriesController()

const deliveriesStatusController = new DeliveriesStatusController()

const deliveriesRoutes = Router()


deliveriesRoutes.use(ensureAuthenticated, verifyUserAuthorization(["sale"]))
deliveriesRoutes.post("/",deliveriesController.create)
deliveriesRoutes.get("/",deliveriesController.index)
deliveriesRoutes.patch("/:id/status", deliveriesStatusController.update)

export{deliveriesRoutes}