import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../services/userService";
import type { Sexo } from "../types/User";


export function UserForm() {
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [idade, setIdade] = useState(0);
  const [cidade, setCidade] = useState("");
  const [sexo, setSexo] = useState<Sexo>("MASCULINO");


  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await createUser({ name, email, idade, sexo, cidade });
      navigate("/users");
    } catch {
      setError("Error creating user");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Create User</h2>

      Name: <span/>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Name"
        required
      />

      <br/>
      Email: <span/>
      <input
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      
      <br/>

      Idade: <span/>
      <input
        type="number"
        value={idade}
        onChange={e => setIdade(Number(e.target.value))}
        placeholder="Idade"
        required
      />
      
      <br/>
      Sexo: <span/>

      <select
         value={sexo}
         onChange={e => setSexo(e.target.value as Sexo)}
      >
        <option value="FEMININO">Feminino</option>
        <option value="MASCULINO">Masculino</option>
      </select>
 
      <br/>
      Cidade: <span/>

      <input
        value={cidade}
        onChange={e => setCidade(e.target.value)}
        placeholder="Cidade"
        required
      />

      <button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Save"}
      </button>
      

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}
