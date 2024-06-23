import { buildJsonSchemas } from 'fastify-zod';
import { z } from 'zod';

export const messageCore = { 
    date:z.date({
        required_error: 'date is required',
        invalid_type_error: 'date must be a date',
    }),
    message: z.string({
        required_error: 'message is required',
        invalid_type_error: 'message must be a string',
    }).min(5, { message: "Must be 5 or more characters long" })
      .max(1023, { message: "Must be 1023 characters or less" }),
};

export const createmessageBodySchema = z.object({ ...messageCore }).strict();

export const updatemessageBodySchema = z
  .object({...messageCore })
  .strict();

export const updatemessageService = z
  .object({ id: z.number(), ...messageCore })
  .strict();

export const messageResponseSchema = z
  .object({
    id: z.number(),
    ...messageCore,
  })
  .strict();

export const paramsIdSchema = z
  .object({
    id: z.string().transform(Number),
  })
  .strict();

export type CreatemessageInput = z.infer<typeof createmessageBodySchema>;
export type messageOutput = z.infer<typeof messageResponseSchema>;
export type ParamsIdInput = z.infer<typeof paramsIdSchema>;
export type UpdatemessageService = z.infer<typeof updatemessageService>;

export const { schemas: messageSchemas, $ref } = buildJsonSchemas(
  {
    createmessageBodySchema,
    messageResponseSchema,
    paramsIdSchema,
    updatemessageService,
  },
  { $id: 'messageSchemas' }
);

