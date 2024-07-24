export function autenticateDocs() {
  const schema = {
    description: 'Authenticate a user',
    tags: ['User'],
    body: {
      type: 'object',
      properties: {
        email: { type: 'string' },
        password: { type: 'string' },
      },
    },
    response: {
      200: {
        description: 'User authenticated successfully',
        type: 'object',
        properties: {
          token: { type: 'string' },
        },
      },
    },
  }
  return schema
}
