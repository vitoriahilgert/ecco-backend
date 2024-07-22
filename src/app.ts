import { fastify } from 'fastify'
import { servicesRoutes } from './http/routes/service-routes'
import { serviceDayRoutes } from './http/routes/service-day-routes'
import { reservationRoutes } from './http/routes/reservation-routes'
import { userRoutes } from './http/routes/userRoutes'
import fastifyJwt from '@fastify/jwt'
import { env } from './env'
import { swaggerDocumentation } from './swaggerDocs'
import { messageRoutes } from './http/routes/message-routes'

export const app = fastify()

swaggerDocumentation(app)
app.register(userRoutes)
app.register(servicesRoutes)
app.register(serviceDayRoutes)
app.register(reservationRoutes)
app.register(messageRoutes)

app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
})
