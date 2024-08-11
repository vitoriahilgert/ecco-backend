import { FastifyInstance } from "fastify";
import { createServiceDay } from "../controllers/service-day/create-service-days-controller";
import { getServiceDayById } from "../controllers/service-day/get-service-day-by-id-controller";
import { updateServiceDay } from "../controllers/service-day/update-service-days-controller";
import { getServiceDaysByService } from "../controllers/service-day/get-service-days-by-service-controller";
import { createServiceDaysDocs } from "./docs/service-days/create-service-days";
import { getServiceDayByIdDocs } from "./docs/service-days/get-service-day-by-id";
import { getServiceDaysByServiceDocs } from "./docs/service-days/get-service-days-by-service";
import { verifyJWT } from "../middlewares/verify-jwt";
import { updateServiceDaysDocs } from "./docs/service-days/updateServiceDays";

export async function serviceDayRoutes(app: FastifyInstance) {
    app.post('/serviceDay', { schema: createServiceDaysDocs(), onRequest: [verifyJWT] }, createServiceDay)
    app.get('/serviceDay/:id', { schema: getServiceDayByIdDocs() }, getServiceDayById)
    app.get('/serviceDays/:id', { schema: getServiceDaysByServiceDocs() }, getServiceDaysByService)
    app.patch('/serviceDay/:serviceId', { schema: updateServiceDaysDocs(), onRequest: [verifyJWT] }, updateServiceDay)
}