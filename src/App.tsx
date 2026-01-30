import {BrowserRouter } from "react-router-dom";
import { Header } from "./components/Header";
import { AppRoutes } from "./routes/AppRoutes";
import { UserList } from "./components/UserList";

export default function App() {
  return (
   <BrowserRouter>
      <Header />
      <UserList/>
      <AppRoutes />
    </BrowserRouter>
  );
}