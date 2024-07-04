import { FastifyInstance } from "fastify";
import { createService } from "../controllers/services/create-service-controller";
import { deleteService } from "../controllers/services/delete-service-controller";
import { getServiceById } from "../controllers/services/get-service-by-id-controller";

export async function servicesRoutes(app: FastifyInstance) {
    app.post('/service', createService)
    app.delete('/service', deleteService)
    app.get('/service', getServiceById)

}