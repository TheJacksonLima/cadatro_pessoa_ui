import { useEffect, useState } from "react";
import { getUsers } from "../services/userService";
import type { User } from "../types/User";

export function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
    
  useEffect(() => {
    setLoading(true);
    setError("");

    getUsers()
      .then(data => setUsers(data))
      .catch(() => setError("Erro ao carregar usuários"))
      .finally(() => setLoading(false));
  }, []); 

  if (loading) {
    return <p>Carregando usuários...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (users.length === 0) {
    return <p>Nenhum usuário cadastrado.</p>;
  }


  return (
    <>
    <h2>Lista de Usuários</h2>

      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Idade</th>
            <th>Sexo</th>
            <th>Cidade</th>
          </tr>
        </thead>

        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.idade}</td>
              <td>{user.sexo}</td>
              <td>{user.cidade}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
