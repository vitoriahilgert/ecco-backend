import { fastify } from 'fastify'
import { servicesRoutes } from './http/routes/service-routes'
import { serviceDayRoutes } from './http/routes/service-day-routes'
import { reservationRoutes } from './http/routes/reservation-routes'
import { userRoutes } from './http/routes/userRoutes'
import fastifyJwt from '@fastify/jwt'
import { env } from './env'
import { swaggerDocumentation } from './swaggerDocs'

export const app = fastify()

swaggerDocumentation(app)
app.register(userRoutes, { prefix: '/user' })
app.register(servicesRoutes, { prefix: '/service' })
app.register(serviceDayRoutes, { prefix: '/service-day' })
app.register(reservationRoutes, { prefix: '/reservation' })

app.register(fastifyJwt, {
  secret: env.JWT_SECRET,
})
