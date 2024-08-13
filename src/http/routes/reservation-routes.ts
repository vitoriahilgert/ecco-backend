import { FastifyInstance } from 'fastify'
import { getUniqueReservation } from '../controllers/reservation/getUniqueReservationController'
import { deleteReservation } from '../controllers/reservation/deleteReservationController'
import { reservationUpdate } from '../controllers/reservation/updateReservationController'
import { createReservation } from '../controllers/reservation/createReservationController'
import { reservationUpdateStatus } from '../controllers/reservation/updateReservationStatusController'
import { createReview } from '../controllers/reservation/createReviewController'
import { getReservation } from '../controllers/reservation/getReservationController'
import { reservationCreateDocs } from './docs/reservation/createReservationDocs'
import { getUniqueDocs } from './docs/reservation/getUniqueReservationDocs'
import { getAllDocs } from './docs/reservation/getReservationDocs'
import { deleteDocs } from './docs/reservation/deleteReservationDocs'
import { updateDocs } from './docs/reservation/updateReservationDocs'
import { verifyJWT } from '../middlewares/verify-jwt'
import { updateReservationStatusDocs } from './docs/reservation/updateReservationStatusDocs'
import { createReviewDocs } from './docs/reservation/createReviewDocs'

export async function reservationRoutes(app: FastifyInstance) {
  app.post('/reservation', { schema: reservationCreateDocs(), onRequest: [verifyJWT] }, createReservation)
  app.get('/reservation/:id', { schema: getUniqueDocs(), onRequest: [verifyJWT] }, getUniqueReservation)
  app.get('/reservation', { schema: getAllDocs(), onRequest: [verifyJWT] }, getReservation)
  app.delete('/reservation/:id', { schema: deleteDocs(), onRequest: [verifyJWT] }, deleteReservation)
  app.put('/reservation/:id', { schema: updateDocs(), onRequest: [verifyJWT] }, reservationUpdate)
  app.patch('/reservation/status/:id', { schema: updateReservationStatusDocs(), onRequest: [verifyJWT] }, reservationUpdateStatus)
  app.post('/reservation/review', { schema: createReviewDocs(), onRequest: [verifyJWT] }, createReview)
}
