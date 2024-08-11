import { FastifyInstance } from 'fastify'
import { createService } from '../controllers/services/create-service-controller'
import { deleteService } from '../controllers/services/delete-service-controller'
import { getServiceById } from '../controllers/services/get-service-by-id-controller'
import { getAllServices } from '../controllers/services/get-all-services-controller'
import { updateService } from '../controllers/services/update-service-controller'
import { createServiceDocs } from './docs/service/create-service-docs'
import { deleteServiceDocs } from './docs/service/delete-service-docs'
import { getServiceByIdDocs } from './docs/service/get-service-by-id-docs'
import { getAllServicesDocs } from './docs/service/get-all-services-docs'
import { searchService } from '../controllers/services/search-service-controller'
import { verifyJWT } from '../middlewares/verify-jwt'
import { updateServiceDocs } from './docs/service/updateServiceDocs'
import { searchServiceDocs } from './docs/service/searchServiceDocs'

export async function servicesRoutes(app: FastifyInstance) {
  app.post('/service', { schema: createServiceDocs(), onRequest: [verifyJWT] }, createService)
  app.patch('/service/:id', { schema: updateServiceDocs(), onRequest: [verifyJWT] }, updateService)
  app.delete('/service/:id', { schema: deleteServiceDocs(), onRequest: [verifyJWT] }, deleteService)
  app.get('/service/:id', { schema: getServiceByIdDocs() }, getServiceById)
  app.get('/service', { schema: getAllServicesDocs() }, getAllServices)
  app.get('/service/search', { schema: searchServiceDocs() }, searchService)
}
