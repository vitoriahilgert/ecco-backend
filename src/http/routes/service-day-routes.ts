import { FastifyInstance } from "fastify";
import { createServiceDay } from "../controllers/service-day/create-service-day-controller";
import { getServiceDaysByService } from "../controllers/service-day/get-service-days-by-service-controller";
import { getServiceDayById } from "../controllers/service-day/get-service-days-by-id-controller";
import { updateServiceDay } from "../controllers/service-day/update-service-days-controller";

export async function serviceDayRoutes(app: FastifyInstance) {
    app.post('/serviceDay', createServiceDay)
    app.get('/serviceDay/:id', getServiceDayById)
    app.get('/serviceDays/:id', getServiceDaysByService)
    app.patch('/serviceDay', updateServiceDay)
}