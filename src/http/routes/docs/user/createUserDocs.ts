export function userCreateDocs() {
  const schema = {
    description: 'Create a new user',
    summary: 'Create a new user',
    tags: ['User'],
    body: {
      type: 'object',
      required: ['fullName', 'email', 'password', 'phoneNumber'],
      properties: {
        fullName: { type: 'string' },
        email: { type: 'string' },
        phoneNumber: { type: 'string' },
        password: { type: 'string' },
        profilePicture: { type: 'string', nullable: true },
        documentFront: { type: 'string', nullable: true },
        documentBack: { type: 'string', nullable: true },
        documentType: { type: 'string', nullable: true },
        verified: { type: 'boolean', default: false },
      },
    },
    response: {
      201: {
        description: 'User created successfully',
        type: 'object',
        properties: {
          fullName: { type: 'string' },
          email: { type: 'string' },
          phoneNumber: { type: 'string' },
          password: { type: 'string' },
          profilePicture: { type: 'string', nullable: true },
          documentFront: { type: 'string', nullable: true },
          documentBack: { type: 'string', nullable: true },
          documentType: { type: 'string', nullable: true },
          verified: { type: 'boolean' },
        },
      },
    },
  }
  return schema
}
