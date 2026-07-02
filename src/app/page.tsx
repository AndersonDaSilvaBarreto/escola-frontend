"use client";

import { useState } from "react";

import { TituloItem } from "@/features/titulos/components/TituloItem";
import { TituloForm } from "@/features/titulos/components/TituloForm";
import { useTitulosQuery } from "@/features/titulos/hooks/useTitulosQuery";

export default function HomePage() {
  const [showForm, setShowForm] = useState(false);
  const {
    data: titulos,
    isLoading,
    isError,
    error,
  } = useTitulosQuery();

  return (
      <main className="min-h-screen bg-slate-100 py-12 px-4">
        <div className="mx-auto max-w-4xl space-y-8">
          <header className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-widest text-slate-500">
                Cadastro
              </p>

              <h1 className="text-4xl font-bold text-slate-800">
                Títulos Acadêmicos
              </h1>
            </div>

            <button
                onClick={() => setShowForm(true)}
                className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-black transition hover:bg-blue-700"
            >
              + Novo título
            </button>
          </header>

          {showForm && (
              <div className="rounded-2xl bg-white p-6 shadow-md">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-semibold">
                    Novo título
                  </h2>

                  <button
                      onClick={() => setShowForm(false)}
                      className="text-slate-500 hover:text-slate-700"
                  >
                    Fechar
                  </button>
                </div>

                <TituloForm
                    onSuccess={() => {
                      setShowForm(false);
                    }}
                />
              </div>
          )}

          {isLoading && (
              <div className="rounded-xl bg-white p-8 text-center shadow">
                Carregando títulos...
              </div>
          )}

          {isError && (
              <div className="rounded-xl border border-red-300 bg-red-50 p-6 text-red-600">
                Erro ao carregar títulos.

                <pre className="mt-2 text-sm">
              {String(error)}
            </pre>
              </div>
          )}

          {!isLoading && !isError && titulos && (
              <div className="space-y-4">
                {titulos.length === 0 && (
                    <div className="rounded-xl bg-white text-black p-10 text-center shadow">
                      Nenhum título cadastrado.
                    </div>
                )}

                {titulos.map((titulo) => (
                    <TituloItem
                        key={titulo.id_titulo}
                        titulo={titulo}
                    />
                ))}
              </div>
          )}
        </div>
      </main>
  );
}
