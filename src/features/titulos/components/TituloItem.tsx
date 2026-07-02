"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Titulo } from "../types/titulo";
import { tituloSchema } from "../schemas/tituloSchema";


import { z } from "zod";
import {useUpdateTituloMutation} from "@/features/titulos/hooks/useUpdateTituloMutation";
import {useDeleteTituloMutation} from "@/features/titulos/hooks/useDeleteTituloMutation";

type FormData = z.infer<typeof tituloSchema>;

type Props = {
    titulo: Titulo;
};

export function TituloItem({ titulo }: Props) {
    const [isEditing, setIsEditing] = useState(false);

    const updateMutation = useUpdateTituloMutation();
    const deleteMutation = useDeleteTituloMutation();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<FormData>({
        resolver: zodResolver(tituloSchema),
        defaultValues: {
            tx_descricao: titulo.tx_descricao
        }
    });

    async function handleUpdate(data: FormData) {
        await updateMutation.mutateAsync({
            id: titulo.id_titulo,
            data
        });

        setIsEditing(false);
    }

    async function handleDelete() {
        const confirmed = window.confirm(
            `Deseja realmente excluir "${titulo.tx_descricao}"?`
        );

        if (!confirmed) {
            return;
        }

        await deleteMutation.mutateAsync(
            titulo.id_titulo
        );
    }

    function cancelEdit() {
        reset({
            tx_descricao: titulo.tx_descricao
        });

        setIsEditing(false);
    }

    return (
        <div className="
            flex
            items-center
            justify-between
            gap-4
            rounded-xl
            border
            border-slate-200
            bg-white
            p-4
            shadow-sm
            text-black
        ">
            <div className="flex-1">
                {!isEditing && (
                    <p className="
                        text-lg
                        font-medium
                        text-slate-800
                    ">
                        {titulo.tx_descricao}
                    </p>
                )}

                {isEditing && (
                    <form
                        onSubmit={handleSubmit(handleUpdate)}
                        className="space-y-2"
                    >
                        <input
                            {...register("tx_descricao")}
                            className="
                                w-full
                                rounded-lg
                                border
                                border-slate-300
                                px-3
                                py-2
                                outline-none
                                focus:border-blue-500
                            "
                        />

                        {errors.tx_descricao && (
                            <p className="
                                text-sm
                                text-red-500
                            ">
                                {errors.tx_descricao.message}
                            </p>
                        )}

                        <div className="flex gap-2">
                            <button
                                type="submit"
                                disabled={
                                    updateMutation.isPending
                                }
                                className="
                                    rounded-lg
                                    bg-blue-600
                                    px-4
                                    py-2
                                    text-white
                                    hover:bg-blue-700
                                "
                            >
                                Salvar
                            </button>

                            <button
                                type="button"
                                onClick={cancelEdit}
                                className="
                                    rounded-lg
                                    border
                                    px-4
                                    py-2
                                "
                            >
                                Cancelar
                            </button>
                        </div>
                    </form>
                )}
            </div>

            {!isEditing && (
                <div className="flex gap-2">
                    <button
                        onClick={() => setIsEditing(true)}
                        className="
                            rounded-lg
                            border
                            border-slate-300
                            px-4
                            py-2
                            hover:bg-slate-100
                        "
                    >
                        Editar
                    </button>

                    <button
                        onClick={handleDelete}
                        disabled={
                            deleteMutation.isPending
                        }
                        className="
                            rounded-lg
                            border
                            border-red-300
                            px-4
                            py-2
                            text-red-600
                            hover:bg-red-50
                        "
                    >
                        Excluir
                    </button>
                </div>
            )}
        </div>
    );
}