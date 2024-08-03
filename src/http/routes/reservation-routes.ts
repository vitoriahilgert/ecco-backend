import { FastifyInstance } from 'fastify'
import { getUniqueReservation } from '../controllers/reservation/getUniqueReservation'
import { deleteReservation } from '../controllers/reservation/deleteReservation'
import { reservationUpdate } from '../controllers/reservation/updateReservation'
import { createReservation } from '../controllers/reservation/createReservation'
import { getReservation } from '../controllers/reservation/getReservation'
import { reservationCreateDocs } from './docs/reservation/createReservationDocs'
import { getUniqueDocs } from './docs/reservation/getUniqueReservationDocs'
import { getAllDocs } from './docs/reservation/getReservationDocs'
import { deleteDocs } from './docs/reservation/deleteReservationDocs'
import { updateDocs } from './docs/reservation/updateReservationDocs'

export async function reservationRoutes(app: FastifyInstance) {
  app.post('/reservation', {schema: reservationCreateDocs()}, createReservation)
  app.get('/reservation/:id', {schema : getUniqueDocs()}, getUniqueReservation)
  app.get('/reservation',{schema: getAllDocs()} ,getReservation)
  app.delete('/reservation/:id', {schema: deleteDocs()},deleteReservation)
  app.put('/reservation/:id', {schema: updateDocs()},reservationUpdate)
}
