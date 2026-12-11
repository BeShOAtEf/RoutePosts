import { Outlet } from "react-router-dom";
import AppNavbar from "./AppNavbar";

export default function Layout() {
  return (
    <>
      <AppNavbar />
      <main className="px-3 pb-10">
        <Outlet />
      </main>
    </>
  );
}
