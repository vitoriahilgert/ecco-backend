import { FastifyInstance } from 'fastify'
import { getUniqueReservation } from '../controllers/reservation/getUniqueReservation'
import { deleteReservation } from '../controllers/reservation/deleteReservation'
import { reservationUpdate } from '../controllers/reservation/updateReservation'
import { createReservation } from '../controllers/reservation/createReservation'

export async function reservationRoutes(app: FastifyInstance) {
  app.post('/reservation', createReservation)
  app.get('/reservation', getUniqueReservation)
  app.delete('/reservation/:id', deleteReservation)
  app.put('/reservation/:id', reservationUpdate)
}
