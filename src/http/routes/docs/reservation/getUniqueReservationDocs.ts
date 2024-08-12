import { format } from "path";
import { tuple } from "zod";

export function getUniqueDocs() {
    return {
        description: 'Get a unique reservation by id',
        tags: ['Reservation'],
        summary: 'Get a unique reservation by id',
        params: {
            type: 'object',
            properties: {
                id: {
                    type: 'string',
                    description: 'Reservation id',
                },
            },
            required: ['id'],
        },
        response: {
            200: {
                description: 'Successful response',
                type: 'object',
                properties: {
                    id: { type: 'string', format: 'uuid' },
                    rejectionReason: { type: 'string', enum: ['DISTANCE_TOO_LARGE', 'NEGATIVE_HISTORY', 'UNAVAILABLE_TIME'], nullable: true },
                    comment: { type: 'string', nullable: true },
                    startingTime: { type: 'string', format: 'date-time' },
                    endTime: { type: 'string', format: 'date-time' },
                    addressNumber: { type: 'integer' },
                    addressStreet: { type: 'string', maxLength: 255 },
                    addressNeighborhood: { type: 'string', maxLength: 255 },
                    addressCity: { type: 'string', maxLength: 255 },
                    addressState: { type: 'string', maxLength: 255 },
                    addressCEP: { type: 'string', },
                    solicitationDate: { type: 'string', format: 'date-time' },
                    commentReviewForProvider: { type: 'string', nullable: true },
                    ratingReviewForProvider: { type: 'number', nullable: true },
                    commentReviewForClient: { type: 'string', nullable: true },
                    ratingReviewForClient: { type: 'number', nullable: true },
                    status: { type: 'string', enum: ['REQUESTED', 'CONFIRMED', 'CANCELLED'] },
                    userEmail: { type: 'string', format: 'uuid' },
                },
            },
            404: {
                description: 'Reservation not found',
                type: 'object',
                properties: {
                    message: { type: 'string' },
                },
            },
        },
    };
}
