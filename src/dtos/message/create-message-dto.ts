import { z } from "zod"

const createMessageDTOSchema = z.object({
    message: z.string(),
    userEmail: z.string().email(),
    reservationID: z.string().uuid()
})

const getMessageDTOSchema = z.object({
    id: z.string().uuid()
})

const updateMessageDTOSchema = z.object({
    message: z.string()
})

type createMessageDTO = z.infer<typeof createMessageDTOSchema>
type getMessageDTO = z.infer<typeof getMessageDTOSchema>
type updateMessageDTO = z.infer<typeof updateMessageDTOSchema>

export {
    createMessageDTOSchema, type createMessageDTO,
    getMessageDTOSchema, type getMessageDTO,
    updateMessageDTOSchema, type updateMessageDTO
}
