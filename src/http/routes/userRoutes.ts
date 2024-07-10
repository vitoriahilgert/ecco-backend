import { FastifyInstance } from 'fastify'
import { userCreate } from '../controllers/userCreate'
import { userGet } from '../controllers/userGet'
import { userDelete } from '../controllers/userDelete'
import { userUpdate } from '../controllers/userUpdate'
import { userGetUnique } from '../controllers/userGetUnique'
import { profile } from '../controllers/profile'
import { verifyJWT } from '../middlewares/verify-jwt'
import { authenticate } from '../controllers/authenticate'
import { userValidateDocument } from '../controllers/userValidateDocument'

export async function userRoutes(app: FastifyInstance) {
  app.post('/user', userCreate)
  app.post('/sessions', authenticate)
  app.get('/user', userGet)
  app.get('/user/:email', userGetUnique)
  app.delete('/user/:email', userDelete)
  app.put('/user/:email', userUpdate)

  // autentificação
  app.get('/me', { onRequest: [verifyJWT] }, profile)

  app.post('/validate', { onRequest: [verifyJWT] }, userValidateDocument)
}
