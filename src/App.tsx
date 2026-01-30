import { Routes, Route, Link, Navigate } from "react-router-dom";
import { UserForm } from "./components/UserForm";
import { UserList } from "./components/UserList";

export default function App() {
  return (
    <>
      <nav style={{ marginBottom: "16px" }}>
        <Link to="/users">Listar Usuários</Link>{" "}
        |{" "}
        <Link to="/users/new">Cadastrar Usuário</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Navigate to="/users" />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/users/new" element={<UserForm />} />
      </Routes>
    </>
  );
}