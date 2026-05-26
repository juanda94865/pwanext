'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-800/90 backdrop-blur-md border-b border-slate-700">
      <div className="max-w-lg mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${pathname === "/" ? "bg-purple-500/20 text-purple-400" : "text-slate-400 hover:text-white"}`}>
          🏠 Inicio
        </Link>
        <Link href="/personalidad" className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${pathname === "/personalidad" ? "bg-purple-500/20 text-purple-400" : "text-slate-400 hover:text-white"}`}>
           Personalidad
        </Link>
      </div>
    </nav>
  );
}