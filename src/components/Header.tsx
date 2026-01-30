import { NavLink } from "react-router-dom";

export function Header() {
  const linkBase =
    "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200";

  const active =
    "text-slate-950 bg-gradient-to-r from-cyan-400 to-fuchsia-500 shadow-[0_0_20px_rgba(34,211,238,0.6)]";

  const inactive =
    "text-slate-300 hover:text-cyan-300 hover:shadow-[0_0_15px_rgba(34,211,238,0.3)]";

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo / Title */}
        <div className="text-lg font-bold tracking-wide">
          <span className="text-cyan-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">
            Cyber
          </span>
          <span className="text-fuchsia-400 drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]">
            Users
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex items-center gap-3">
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? active : inactive}`
            }
          >
            Listar Usuários
          </NavLink>

          <NavLink
            to="/create"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? active : inactive}`
            }
          >
            Cadastrar Usuário
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
