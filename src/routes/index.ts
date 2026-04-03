import { Router } from "express"
import { usersRouters } from "@/routes/users-routes.js"
import {sessionsRoutes} from "@/routes/sessions-routes.js"
import {deliveriesRoutes} from "@/routes/deliveries-routes.js"
import {deliveryLogsRoutes} from "@/routes/delivery-logs-routes.js"

const routes = Router()

routes.use("/users", usersRouters)
routes.use("/sessions",sessionsRoutes)
routes.use("/deliveries", deliveriesRoutes)
routes.use("/delivery-logs/", deliveryLogsRoutes)
export { routes }