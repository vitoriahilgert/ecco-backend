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
import { getUserDocs } from './docs/getUserDocs'
import { getUniqueUserDocs } from './docs/getUniqueUserDocs'
import { deleteUserDocs } from './docs/deleteUserDocs'
import { updateUserDocs } from './docs/updateUserDocs'
import { autenticateDocs } from './docs/autenticateDocs'
import { validateUserDocs } from './docs/validateUserDocs'

export async function userRoutes(app: FastifyInstance) {
  app.post('/user', { schema: userCreateDocs() }, userCreate)
  app.post('/sessions', { schema: autenticateDocs() }, authenticate)
  app.get('/user', { schema: getUserDocs() }, userGet)
  app.get('/user/:email', { schema: getUniqueUserDocs() }, userGetUnique)
  app.delete('/user/:email', { schema: deleteUserDocs() }, userDelete)
  app.put('/user/:email', { schema: updateUserDocs() }, userUpdate)

  // autentificação
  app.get('/me', { onRequest: [verifyJWT] }, profile)

  app.put(
    '/validateUser/:email',
    { schema: validateUserDocs() },
    userValidateDocument,
  )
}
