"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.app = void 0;
const fastify_1 = require("fastify");
const service_routes_1 = require("./http/routes/service-routes");
exports.app = (0, fastify_1.fastify)();
exports.app.register(service_routes_1.servicesRoutes);
