import { FastifyInstance } from "fastify";
import { createMessage } from "../controllers/messages/createMessageController";
import { getMessage } from "../controllers/messages/getMessageByIdController";
import { getMessageByReservation } from "../controllers/messages/getMessageByReservationController";
import { deleteMessage } from "../controllers/messages/deleteMessageController";
import { updateMessage } from "../controllers/messages/updateMessageController";
import { verifyJWT } from "../middlewares/verify-jwt";
import { messageCreateDocs } from "./docs/message/createMessageDocs";
import { deleteMessageDocs } from "./docs/message/deleteMessageDocs";
import { updateMessageDocs } from "./docs/message/updateMessageDocs";
import { getMessageByIdDocs } from "./docs/message/getMessageByIdDocs";
import { getMessagesByReservationDocs } from "./docs/message/getMessagesByReservationDocs";

export async function messageRoutes(app: FastifyInstance) {
    app.post('/message', { schema: messageCreateDocs(), onRequest: [verifyJWT] }, createMessage)
    app.patch('/message/:id', { schema: updateMessageDocs(), onRequest: [verifyJWT] }, updateMessage)
    app.delete('/message/:id', { schema: deleteMessageDocs(), onRequest: [verifyJWT] }, deleteMessage)
    app.get('/message/:id', { schema: getMessageByIdDocs(), onRequest: [verifyJWT] }, getMessage)
    app.get('/messages/:id', { schema: getMessagesByReservationDocs(), onRequest: [verifyJWT] }, getMessageByReservation)

}