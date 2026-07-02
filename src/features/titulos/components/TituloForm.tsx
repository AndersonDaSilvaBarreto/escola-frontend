"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    tituloSchema,
    TituloFormData
} from "../schemas/tituloSchema";
import {useCreateTituloMutation} from "@/features/titulos/hooks/useCreateTituloMutation";


type Props = {
    onSuccess?: () => void;
};

export function TituloForm({ onSuccess }: Props) {
    const mutation = useCreateTituloMutation();

    const {
        register,
        handleSubmit,
        reset,
        formState: {
            errors,
            isSubmitting
        }
    } = useForm<TituloFormData>({
        resolver: zodResolver(tituloSchema),
        defaultValues: {
            tx_descricao: ""
        }
    });

    async function onSubmit(data: TituloFormData) {
        await mutation.mutateAsync(data);
        window.location.reload();
        reset();

        onSuccess?.();
    }

    return (
        <form className={"text-black"} onSubmit={handleSubmit(onSubmit)}>
            <div className={"md:5"}>
                <label className={"md"}>
                    Descrição
                </label>

                <input
                    type="text"
                    {...register("tx_descricao")}
                />

                {errors.tx_descricao && (
                    <p>
                        {errors.tx_descricao.message}
                    </p>
                )}
            </div>

            <button
                type="submit"
                disabled={
                    mutation.isPending ||
                    isSubmitting
                }
            >
                {mutation.isPending
                    ? "Salvando..."
                    : "Salvar"}
            </button>
        </form>
    );
}