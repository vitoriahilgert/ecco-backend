import { FastifyInstance } from 'fastify'
import { getUniqueReservation } from '../controllers/reservation/getUniqueReservation'
import { deleteReservation } from '../controllers/reservation/deleteReservation'
import { reservationUpdate } from '../controllers/reservation/updateReservation'
import { createReservation } from '../controllers/reservation/createReservation'
import { reservationGet } from '../controllers/reservation/reservationGet'
import { reservationUpdateStatus } from '../controllers/reservation/updateReservationStatus'
import { createReview } from '../controllers/reservation/createReview'
import { verifyJWT } from '../middlewares/verify-jwt'

export async function reservationRoutes(app: FastifyInstance) {
  app.post('/reservation', createReservation)
  app.get('/reservation/:id', getUniqueReservation)
  app.get('/reservation', reservationGet)
  app.delete('/reservation/:id', deleteReservation)
  app.put('/reservation/:id', reservationUpdate)
  app.patch('/reservation/status/:id', { onRequest: [verifyJWT] }, reservationUpdateStatus)
  app.post('/reservation/review', { onRequest: [verifyJWT] }, createReview)
}
