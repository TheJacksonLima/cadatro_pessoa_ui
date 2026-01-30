import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../services/userService";
import type { User } from "../types/User";

export function UserList() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <div className="rounded-2xl border border-cyan-500/20 bg-slate-950/60 px-6 py-5 shadow-[0_0_30px_rgba(34,211,238,0.15)] backdrop-blur">
          <p className="text-sm text-slate-300">Loading users...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4">
        <div className="max-w-lg rounded-2xl border border-rose-500/30 bg-rose-500/10 px-6 py-5 text-rose-200">
          <p className="font-semibold">Error loading users</p>
          <p className="mt-1 text-sm opacity-90">
            {error instanceof Error ? error.message : "Unexpected error"}
          </p>
        </div>
      </div>
    );
  }

  const users = (data ?? []) as User[];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-4 py-10">
      <div className="mx-auto w-full max-w-5xl rounded-2xl border border-cyan-500/20 bg-slate-950/60 p-6 shadow-[0_0_40px_rgba(34,211,238,0.12)] backdrop-blur">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-wide">
              <span className="text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
                User
              </span>{" "}
              <span className="text-fuchsia-400 drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]">
                List
              </span>
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Table layout • React Query cache • Neon cyberpunk theme
            </p>
          </div>

          <div className="text-sm text-slate-300">
            Total:{" "}
            <span className="font-semibold text-slate-100">
              {users.length}
            </span>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-fuchsia-500/20">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-gradient-to-r from-fuchsia-500/15 to-cyan-400/15">
                <tr className="text-slate-200">
                  <th className="px-4 py-3 font-semibold">Nome</th>
                  <th className="px-4 py-3 font-semibold">Email</th>
                  <th className="px-4 py-3 font-semibold">Idade</th>
                  <th className="px-4 py-3 font-semibold">Sexo</th>
                  <th className="px-4 py-3 font-semibold">Cidade</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800">
                {users.map(user => (
                  <tr
                    key={user.id}
                    className="hover:bg-cyan-400/5 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <span className="font-medium text-slate-100">
                        {user.name}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-300">{user.email}</td>
                    <td className="px-4 py-3 text-slate-300">{user.idade}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded-full border border-cyan-500/20 bg-cyan-400/10 px-2 py-1 text-xs text-cyan-200">
                        {user.sexo}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-300">{user.cidade}</td>
                  </tr>
                ))}

                {users.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-slate-400">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-xs text-slate-400">
          Dica: quando você cria um usuário no form, o cache é invalidado e essa
          lista refaz o fetch automaticamente.
        </p>
      </div>
    </div>
  );
}
