import { FastifyInstance } from "fastify";
import { createService } from "../controllers/services/create-service-controller";

export async function servicesRoutes(app: FastifyInstance) {
    app.post('/service', createService)

}