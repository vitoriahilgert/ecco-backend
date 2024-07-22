import { z } from "zod"

const createMessageDTOSchema = z.object({
    message: z.string(),
    //id: z.string().uuid(),
    userEmail: z.string().email(),
    reservationID: z.string().uuid()
})

type createMessageDTO = z.infer<typeof createMessageDTOSchema>

export { createMessageDTOSchema, type createMessageDTO }
