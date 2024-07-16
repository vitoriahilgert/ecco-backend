<<<<<<< HEAD
import { buildJsonSchemas } from 'fastify-zod'
import { z } from 'zod'
=======
/*
import { buildJsonSchemas } from 'fastify-zod';
import { z } from 'zod';
>>>>>>> 5e4dc2ac219879f7c812a466b5ef6be50c3dc4dd

export const messageCore = {
  date: z.date({
    required_error: 'date is required',
    invalid_type_error: 'date must be a date',
  }),
  message: z
    .string({
      required_error: 'message is required',
      invalid_type_error: 'message must be a string',
    })
    .min(5, { message: 'Must be 5 or more characters long' })
    .max(1023, { message: 'Must be 1023 characters or less' }),
}

export const createMessageBodySchema = z.object({ ...messageCore }).strict()

export const updateMessageBodySchema = z.object({ ...messageCore }).strict()

export const updateMessageService = z
  .object({ id: z.number(), ...messageCore })
  .strict()

export const MessageResponseSchema = z
  .object({
    id: z.number(),
    ...messageCore,
  })
  .strict()

export const paramsIdSchema = z
  .object({
    id: z.string().transform(Number),
  })
  .strict()

export type CreateMessageInput = z.infer<typeof createMessageBodySchema>
export type MessageOutput = z.infer<typeof MessageResponseSchema>
export type ParamsIdInput = z.infer<typeof paramsIdSchema>
export type UpdateMessageService = z.infer<typeof updateMessageService>

export const { schemas: messageSchemas, $ref } = buildJsonSchemas(
  {
    createMessageBodySchema,
    MessageResponseSchema,
    paramsIdSchema,
    updateMessageService,
  },
<<<<<<< HEAD
  { $id: 'MessageSchemas' },
)
=======
  { $id: 'MessageSchemas' }
);
*/
>>>>>>> 5e4dc2ac219879f7c812a466b5ef6be50c3dc4dd
