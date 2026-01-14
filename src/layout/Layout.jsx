import { Outlet } from "react-router-dom";
import Header from "./Header";

export default function Layout() {
  return (
    <div className="flex flex-col h-full flex-1">
      <Header />
      <Outlet />
    </div>
  );
}
