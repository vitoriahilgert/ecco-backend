import { FastifyInstance } from "fastify";
import { createMessage } from "../controllers/messages/createMessage";
import { getMessage } from "../controllers/messages/getMessageById";
import { getMessageByReservation } from "../controllers/messages/getMessageByReservation";
import { deleteMessage } from "../controllers/messages/deleteMessage";
import { updateMessage } from "../controllers/messages/updateMessage";

export async function messageRoutes(app: FastifyInstance) {
    app.post('/message', createMessage)
    app.patch('/message/:id', updateMessage)
    app.delete('/message/:id', deleteMessage)
    app.get('/message/:id', getMessage)
    app.get('/messages/:id', getMessageByReservation)

}