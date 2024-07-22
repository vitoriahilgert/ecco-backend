import { FastifyInstance } from "fastify";
import { createMessage } from "../controllers/messages/createMessage";

export async function messageRoutes(app: FastifyInstance) {
    app.post('/message', createMessage)

}