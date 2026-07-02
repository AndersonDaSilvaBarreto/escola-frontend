import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createTitulo} from "@/features/titulos/api/tituloApi";
import {tituloKeys} from "@/features/titulos/queryKeys";

export function useCreateTituloMutation() {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: createTitulo,
        onSuccess() {
            queryClient.invalidateQueries({
                queryKey: [tituloKeys.all]
            })
        }
    })
}