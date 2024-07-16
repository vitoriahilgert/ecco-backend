import { FastifyInstance } from 'fastify'

export async function reservationRoutes(app: FastifyInstance) {
  app.post('/reservation', reservationCreate)
  app.get('/reservation', reservationGet)
  app.delete('/reservation/:id', reservationDelete)
  app.put('/reservation/:id', reservationUpdate)
}
