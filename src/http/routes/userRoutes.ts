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
import { userCreateDocs } from './docs/user/createUserDocs'
import { getUserDocs } from './docs/user/getUserDocs'
import { getUniqueUserDocs } from './docs/user/getUniqueUserDocs'
import { deleteUserDocs } from './docs/user/deleteUserDocs'
import { updateUserDocs } from './docs/user/updateUserDocs'
import { autenticateDocs } from './docs/user/autenticateDocs'
import { validateUserDocs } from './docs/user/validateUserDocs'

export async function userRoutes(app: FastifyInstance) {
  app.post('/user', { schema: userCreateDocs() }, userCreate)
  app.post('/sessions', { schema: autenticateDocs() }, authenticate)
  app.get('/user', { schema: getUserDocs() }, userGet)
  app.get('/user/:email', { schema: getUniqueUserDocs() }, userGetUnique)
  app.delete('/user', { schema: deleteUserDocs(), onRequest: [verifyJWT] }, userDelete)
  app.put('/user/:email', { schema: updateUserDocs(), onRequest: [verifyJWT] }, userUpdate)

  // autenticação
  app.get('/me', { onRequest: [verifyJWT] }, profile)

  app.put(
    '/validateUser/:email',
    { schema: validateUserDocs(), onRequest: [verifyJWT] },
    userValidateDocument,
  )
}
