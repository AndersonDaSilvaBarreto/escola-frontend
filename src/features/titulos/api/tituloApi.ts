import { api } from "@/lib/api";
import { Titulo } from "@/features/titulos/types/titulo";
import { UpdateTituloRequest } from "../types/updateTituloRequest";
import { CreateTituloRequest } from "../types/createTituloRequest";

export async function findAllTitulos(): Promise<Titulo[]> {
    const response = await api.get<Titulo[]>("/titulos");
    return response.data;
}


export async function findTituloById(id: number): Promise<Titulo> {
    const response = await api.get<Titulo>(`/titulos/${id}`);

    return response.data;
}

export async function createTitulo(
    data: CreateTituloRequest
): Promise<Titulo> {
    const response = await api.post<Titulo>(
        "/titulos",
        data
    );

    return response.data;
}

export async function updateTitulo(
    id: number,
    data: UpdateTituloRequest
): Promise<Titulo> {
    const response = await api.patch<Titulo>(
        `/titulos/${id}`,
        data
    );

    return response.data;
}

export async function deleteTitulo(
    id: number
): Promise<void> {
    await api.delete(`/titulos/${id}`);
}

