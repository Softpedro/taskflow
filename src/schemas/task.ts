import { z }  from "zod";

export const taskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'por lo menos debes tenner digitos')
    .max(80, 'maximo 80 caracteres'),
  description: z
    .string()
    .trim()
    .max(200, 'maximo 200 digitos')
    .optional(),
  priority: z.enum(['urgent', 'high', 'medium', 'low'], 'Elige una prioridad'),
})

export type TaskFormData = z.infer<typeof taskSchema>