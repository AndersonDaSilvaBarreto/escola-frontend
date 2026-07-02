export const tituloKeys = {
    all: ["titulos"] as const,

    detail: (id: number) =>
        ["titulos", id] as const,
};