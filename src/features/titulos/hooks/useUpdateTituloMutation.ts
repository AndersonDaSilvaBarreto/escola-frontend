import {useMutation, useQueryClient} from "@tanstack/react-query";
import {UpdateTituloRequest} from "@/features/titulos/types/updateTituloRequest";
import {updateTitulo} from "@/features/titulos/api/tituloApi";
import {tituloKeys} from "@/features/titulos/queryKeys";

export function useUpdateTituloMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         id,
                         data
                     }: {
            id: number;
            data: UpdateTituloRequest;
        }) => updateTitulo(id, data),

        onSuccess(_, variables) {
            queryClient.invalidateQueries({
                queryKey: tituloKeys.all
            });

            queryClient.invalidateQueries({
                queryKey: tituloKeys.detail(
                    variables.id
                )
            });
        }
    });
}