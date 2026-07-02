import { useQuery } from "@tanstack/react-query";
import { findTituloById } from "../api/tituloApi";
import { tituloKeys } from "../queryKeys";

export function useTituloQuery(id: number) {
    return useQuery({
        queryKey: tituloKeys.detail(id),
        queryFn: () => findTituloById(id),
        enabled: !!id
    });
}