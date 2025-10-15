import { z } from 'zod'

// Example
export const schemaReqQueryBase = z.object({
  page: z.number().optional(),
  size: z.number().optional(),
})

export type ReqQueryBase = z.infer<typeof schemaReqQueryBase>
