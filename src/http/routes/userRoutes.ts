import { FastifyInstance } from "fastify";
import { userCreate } from "../controllers/userCreate";
import { userGet } from "../controllers/userGet";
import { userDelete } from "../controllers/userDelete";
import { userUpdate } from "../controllers/userUpdate";
import { userGetUnique } from "../controllers/userGetUnique";

export async function userRoutes(app: FastifyInstance) {
    app.post('/user', userCreate);
    app.get('/user', userGet);
    app.get('/user/:email', userGetUnique);
    app.delete('/user/:email', userDelete);
    app.put('/user/:email', userUpdate);
}