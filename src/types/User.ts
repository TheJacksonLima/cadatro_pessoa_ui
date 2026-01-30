export type Sexo = "MASCULINO" | "FEMININO";

export type User = {
  id: number;
  name: string;
  idade: number;
  cidade: string;
  sexo:  Sexo;
  email: string;
};