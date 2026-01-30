import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createUser } from "../services/userService";
import type { Sexo } from "../types/User";

export function UserForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [idade, setIdade] = useState(0);
  const [cidade, setCidade] = useState("");
  const [sexo, setSexo] = useState<Sexo>("MASCULINO");

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setName("");
      setEmail("");
      setIdade(0);
      setCidade("");
      setSexo("MASCULINO");
    }
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({ name, email, idade, sexo, cidade });
  }

  const isPending = mutation.isPending;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl rounded-2xl border border-fuchsia-500/30 bg-slate-950/60 p-6 shadow-[0_0_40px_rgba(217,70,239,0.20)] backdrop-blur">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-wide">
            <span className="text-fuchsia-400 drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]">
              Create
            </span>{" "}
            <span className="text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
              User
            </span>
          </h2>
        </div>

        {mutation.isError && (
          <div className="mb-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            <p className="font-semibold">Could not create user</p>
            <p className="mt-1 opacity-90">
              {mutation.error instanceof Error
                ? mutation.error.message
                : "Unexpected error"}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-slate-200">
              Name
            </label>
            <input
              className="mt-2 w-full rounded-xl border border-cyan-500/20 bg-slate-950 px-4 py-3 text-slate-100 outline-none
                         shadow-[0_0_18px_rgba(34,211,238,0.12)]
                         focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Ex: Jackson Lima"
              required
              autoComplete="name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-slate-200">
              Email
            </label>
            <input
              className="mt-2 w-full rounded-xl border border-fuchsia-500/20 bg-slate-950 px-4 py-3 text-slate-100 outline-none
                         shadow-[0_0_18px_rgba(217,70,239,0.10)]
                         focus:border-fuchsia-400/60 focus:ring-2 focus:ring-fuchsia-400/20"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@domain.com"
              required
              autoComplete="email"
              inputMode="email"
            />
          </div>

          {/* Grid: idade + sexo */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-slate-200">
                Idade
              </label>
              <input
                className="mt-2 w-full rounded-xl border border-cyan-500/20 bg-slate-950 px-4 py-3 text-slate-100 outline-none
                           focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
                type="number"
                value={idade}
                onChange={e => setIdade(Number(e.target.value))}
                min={0}
                placeholder="Ex: 29"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-200">
                Sexo
              </label>
              <select
                className="mt-2 w-full rounded-xl border border-fuchsia-500/20 bg-slate-950 px-4 py-3 text-slate-100 outline-none
                           focus:border-fuchsia-400/60 focus:ring-2 focus:ring-fuchsia-400/20"
                value={sexo}
                onChange={e => setSexo(e.target.value as Sexo)}
              >
                <option value="FEMININO">Feminino</option>
                <option value="MASCULINO">Masculino</option>
              </select>
            </div>
          </div>

          {/* Cidade */}
          <div>
            <label className="block text-sm font-medium text-slate-200">
              Cidade
            </label>
            <input
              className="mt-2 w-full rounded-xl border border-cyan-500/20 bg-slate-950 px-4 py-3 text-slate-100 outline-none
                         focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20"
              value={cidade}
              onChange={e => setCidade(e.target.value)}
              placeholder="Ex: Curitiba"
              required
              autoComplete="address-level2"
            />
          </div>

          {/* Action */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isPending}
              className="w-full rounded-xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-5 py-3 font-semibold text-slate-950
                         shadow-[0_0_30px_rgba(34,211,238,0.25)]
                         hover:opacity-95 active:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isPending ? "Saving..." : "Save"}
            </button>

            <p className="mt-3 text-xs text-slate-400">
              Tip: O botão desabilita durante o POST (mutation.isPending).
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
