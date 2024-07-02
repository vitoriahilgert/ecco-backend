"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceError = void 0;
class ServiceError extends Error {
    constructor(message, status) {
        super("Service error: " + message);
        this.status = status;
    }
}
exports.ServiceError = ServiceError;
