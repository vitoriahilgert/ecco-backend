import { FastifyInstance } from "fastify";
import { createMessage } from "../controllers/messages/createMessage";
import { getMessage } from "../controllers/messages/getMessageById";
import { getMessageByReservation } from "../controllers/messages/getMessageByReservation";
import { deleteMessage } from "../controllers/messages/deleteMessage";
import { updateMessage } from "../controllers/messages/updateMessage";
import { verifyJWT } from "../middlewares/verify-jwt";

export async function messageRoutes(app: FastifyInstance) {
    app.post('/message', { onRequest: [verifyJWT] }, createMessage)
    app.patch('/message/:id', { onRequest: [verifyJWT] }, updateMessage)
    app.delete('/message/:id', { onRequest: [verifyJWT] }, deleteMessage)
    app.get('/message/:id', { onRequest: [verifyJWT] }, getMessage)
    app.get('/messages/:id', { onRequest: [verifyJWT] }, getMessageByReservation)

}