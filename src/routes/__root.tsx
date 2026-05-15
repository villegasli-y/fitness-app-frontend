import { Outlet, createRootRoute } from "@tanstack/react-router";
import AppBar from "@/components/appBar";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="w-screen h-screen bg-slate-50">
      <AppBar />
      <main className="flex justify-center items-center w-full p-6">
        <Outlet />
      </main>
    </div>
  );
}