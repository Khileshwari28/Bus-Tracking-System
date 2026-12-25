import { useNavigate } from "react-router-dom";

export default function NavBar() {
  const navigate = useNavigate();
  const signedIn = !!localStorage.getItem("token");
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3 text-xl font-extrabold">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand"><img src="/logo1.png" alt="" className="h-7 w-7" /></span>
          Track Your Bus
        </div>
        {signedIn && (
          <button onClick={logout} className="cursor-pointer rounded-lg border border-slate-300 px-4 py-2 hover:bg-paper">
            Log out
          </button>
        )}
      </div>
    </header>
  );
}
