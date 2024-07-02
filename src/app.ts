import { fastify } from 'fastify'
import { servicesRoutes } from './http/routes/service-routes'

export const app = fastify()

app.register(servicesRoutes)
