import { Routes, Route, Navigate } from "react-router-dom";
import { UserList } from "../components/UserList";
import { UserForm } from "../components/UserForm";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/users" />} />
      <Route path="/users" element={<UserList />} />
      <Route path="/create" element={<UserForm />} />
    </Routes>
  );
}
