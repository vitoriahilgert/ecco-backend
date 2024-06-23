import { createmessageBodySchema, messageResponseSchema, paramsIdSchema, updatemessageService } from '../message/messageSchema'

describe('Message Schemas Validation', () => {
  it('should validate create message body schema', () => {
    const validData = {
      date: new Date(),
      message: "Hello, world!",
    };

    const invalidData = {
      date: "invalid-date",
      message: "Hi",
    };

    // Testando dados válidos
    expect(() => createmessageBodySchema.parse(validData)).not.toThrow();

    // Testando dados inválidos
    expect(() => createmessageBodySchema.parse(invalidData)).toThrow();
  });
});
