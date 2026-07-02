import {z} from "zod";

export const tituloSchema = z.object(
    {
        tx_descricao: z
            .string()
            .trim()
            .min(3)
            .max(100)
    }
)

export type TituloFormData = z.infer<typeof tituloSchema>