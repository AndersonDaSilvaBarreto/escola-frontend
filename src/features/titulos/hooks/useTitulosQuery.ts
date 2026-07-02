import {useQuery} from "@tanstack/react-query";
import {tituloKeys} from "@/features/titulos/queryKeys";
import {findAllTitulos} from "@/features/titulos/api/tituloApi";

export function useTitulosQuery() {
    return useQuery({
        queryKey: tituloKeys.all,
        queryFn: findAllTitulos
    })
}