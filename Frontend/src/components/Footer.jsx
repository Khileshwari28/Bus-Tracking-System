export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 px-4 py-5 text-center text-sm text-slate-600">
      © {new Date().getFullYear()} Track Your Bus. Map data © OpenStreetMap contributors.
    </footer>
  );
}
