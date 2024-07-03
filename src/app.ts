import {fastify} from 'fastify'
import { userRoutes } from './http/routes/userRoutes'
import fastifyJwt from '@fastify/jwt'
import { env } from './env'

export const app = fastify()    

app.register(userRoutes)

app.register(fastifyJwt,{
    secret: env.JWT_SECRET
})