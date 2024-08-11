import fastifySwagger from '@fastify/swagger'
import { FastifyInstance } from 'fastify'
import fastifySwaggerUI from '@fastify/swagger-ui'
  ; ('@fastify/swagger-ui')
export async function swaggerDocumentation(app: FastifyInstance) {
  app.register(fastifySwagger, {
    openapi: {
      openapi: '3.0.0',
      info: {
        title: 'Cati Trainee Backend - Node.js',
        description: 'Testing the Fastify swagger API',
        version: '0.1.0',
      },
      servers: [
        {
          url: 'http://localhost:5432',
          description: 'Development server',
        },
      ],
      tags: [
        { name: 'User', description: 'User related end-points' },
        { name: 'Message', description: 'Message related end-points' },
        { name: 'Reservation', description: 'Reservation related end-points' },
        { name: 'Service', description: 'Service related end-points' },
        { name: 'ServiceDay', description: 'Service days related end-points' },
      ],
      components: {
        securitySchemes: {
          BearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
          },
        },
      },
      externalDocs: {
        url: 'https://swagger.io',
        description: 'Find more info here',
      },
    },
  })

  app.register(fastifySwaggerUI, {
    routePrefix: '/docs',
  })
}
