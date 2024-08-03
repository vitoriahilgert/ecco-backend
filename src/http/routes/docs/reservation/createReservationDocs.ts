export function reservationCreateDocs(){
    const schema = {
        description: 'Create a Reservation',
        tags: ['Reservation'],
        body: {
            type: 'object',
            required: ['startingTime', 'endTime', 'addressNumber', 'addressStreet', 'addressNeighborhood', 'addressCity', 'addressState', 'addressCEP', 'userEmail', 'serviceId'],
            properties: {
                startingTime: { type: 'string', format: 'date-time' },
                endTime: { type: 'string', format: 'date-time' },
                addressNumber: { type: 'integer' },
                addressStreet: { type: 'string' },
                addressNeighborhood: { type: 'string' },
                addressCity: { type: 'string' },
                addressState: { type: 'string' },
                addressCEP: { type: 'string' },
                userEmail: { type: 'string', format: 'email' },
                serviceId: { type: 'string' },
            }
        },
    }
    return schema;
}
