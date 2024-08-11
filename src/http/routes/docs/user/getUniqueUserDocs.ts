export function getUniqueUserDocs() {
  const schema = {
    description: 'Get a user by email',
    summary: 'Get a user by email',
    tags: ['User'],
    params: {
      type: 'object',
      properties: {
        email: { type: 'string' },
      },
    },
    response: {
      200: {
        description: 'User found successfully',
        type: 'object',
        properties: {
          fullname: { type: 'string' },
          email: { type: 'string' },
          phoneNumber: { type: 'string' },
          password: { type: 'string' },
          documentFront: { type: 'string' },
          documentBack: { type: 'string' },
          documentType: { type: 'string' },
          verified: { type: 'boolean' },
          avaliation: { type: 'number' },
        },
      },
    },
  }
  return schema
}
