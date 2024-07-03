import { FastifyInstance } from "fastify";
import { createService } from "../controllers/services/create-service-controller";
import { deleteService } from "../controllers/services/delete-service-controller";

export async function servicesRoutes(app: FastifyInstance) {
    app.post('/service', createService)
    app.delete('/service', deleteService)

}