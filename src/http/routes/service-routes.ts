import { FastifyInstance } from "fastify";
import { createService } from "../controllers/services/create-service-controller";
import { deleteService } from "../controllers/services/delete-service-controller";
import { getServiceById } from "../controllers/services/get-service-by-id-controller";
import { getAllServices } from "../controllers/services/get-all-services-controller";
import { updateService } from "../controllers/services/update-service-controller";

export async function servicesRoutes(app: FastifyInstance) {
    app.post('/service', createService)
    app.patch('/service', updateService)
    app.delete('/service/:id', deleteService)
    app.get('/service/:id', getServiceById)
    app.get('/service', getAllServices)

}