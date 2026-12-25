import NavBar from "./NavBar";
import Footer from "./Footer";
import Login from "./Login";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <main className="flex flex-1 items-center bg-white">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">Buses run late. You won’t.</h1>
            <p className="mt-4 max-w-md text-lg text-slate-600">See where your bus is on the map and leave for the stop at the right time.</p>
          </div>
          <Login />
        </div>
      </main>
      <Footer />
    </div>
  );
}
