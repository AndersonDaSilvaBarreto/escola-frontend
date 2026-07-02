import {useMutation, useQueryClient} from "@tanstack/react-query";
import {deleteTitulo} from "@/features/titulos/api/tituloApi";
import {tituloKeys} from "@/features/titulos/queryKeys";

export function useDeleteTituloMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteTitulo,

        onSuccess() {
            queryClient.invalidateQueries({
                queryKey: tituloKeys.all
            });
        }
    });
}