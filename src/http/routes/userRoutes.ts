import { FastifyInstance } from 'fastify'
import { userCreate } from '../controllers/user/createUserController'
import { userGet } from '../controllers/user/getAllUsersController'
import { userDelete } from '../controllers/user/deleteUserController'
import { userUpdate } from '../controllers/user/updateUserController'
import { userGetUnique } from '../controllers/user/getUserByIdController'
import { profile } from '../controllers/user/getUserProfileController'
import { verifyJWT } from '../middlewares/verify-jwt'
import { authenticate } from '../controllers/user/authenticateUserController'
import { userValidateDocument } from '../controllers/user/validateDocumentController'
import { userCreateDocs } from './docs/user/createUserDocs'
import { getUserDocs } from './docs/user/getUserDocs'
import { getUniqueUserDocs } from './docs/user/getUniqueUserDocs'
import { deleteUserDocs } from './docs/user/deleteUserDocs'
import { updateUserDocs } from './docs/user/updateUserDocs'
import { authenticateDocs } from './docs/user/authenticateDocs'
import { validateUserDocs } from './docs/user/validateUserDocs'

export async function userRoutes(app: FastifyInstance) {
  app.post('/user', { schema: userCreateDocs() }, userCreate)
  app.post('/sessions', { schema: authenticateDocs() }, authenticate) // autenticação
  app.get('/user', { schema: getUserDocs() }, userGet)
  app.get('/user/:email', { schema: getUniqueUserDocs() }, userGetUnique)
  app.delete('/user', { schema: deleteUserDocs(), onRequest: [verifyJWT] }, userDelete)
  app.put('/user/:email', { schema: updateUserDocs(), onRequest: [verifyJWT] }, userUpdate)


  app.get('/me', { onRequest: [verifyJWT] }, profile) // recebimento do perfil do usuário logado

  app.put('/validateUser', { schema: validateUserDocs(), onRequest: [verifyJWT] }, userValidateDocument)
}
