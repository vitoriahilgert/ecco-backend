import { fastify } from 'fastify'
import { servicesRoutes } from './http/routes/service-routes'
import { serviceDayRoutes } from './http/routes/service-day-routes'

export const app = fastify()

app.register(servicesRoutes)
app.register(serviceDayRoutes)
