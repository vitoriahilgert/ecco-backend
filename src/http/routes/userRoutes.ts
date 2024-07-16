import { FastifyInstance } from 'fastify'
import { userCreate } from '../controllers/user/userCreate'
import { userGet } from '../controllers/user/userGet'
import { userDelete } from '../controllers/user/userDelete'
import { userUpdate } from '../controllers/user/userUpdate'
import { userGetUnique } from '../controllers/user/userGetUnique'
import { profile } from '../controllers/user/profile'
import { verifyJWT } from '../middlewares/verify-jwt'
import { authenticate } from '../controllers/user/authenticate'
import { userValidateDocument } from '../controllers/user/userValidateDocument'
import { userCreateDocs } from './docs/createUserDocs'

export async function userRoutes(app: FastifyInstance) {
  app.post('/user', { schema: userCreateDocs() }, userCreate)
  app.post('/sessions', authenticate)
  app.get('/user', userGet)
  app.get('/user/:email', userGetUnique)
  app.delete('/user/:email', userDelete)
  app.put('/user/:email', userUpdate)

  // autentificação
  app.get('/me', { onRequest: [verifyJWT] }, profile)

  app.put('/validateUser/:email', userValidateDocument)
}
