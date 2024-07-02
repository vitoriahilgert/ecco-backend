"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.servicesRoutes = servicesRoutes;
const create_service_controller_1 = require("../controllers/services/create-service-controller");
async function servicesRoutes(app) {
    app.post('/service', create_service_controller_1.createService);
}
