"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
export const Logo = () => <a href="#home" className="text-xl font-extrabold tracking-[0.18em]">HADSAN<span className="ml-1 inline-block size-2 bg-blue-500" /></a>;
export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/75 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <Logo />
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        <nav className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-16 flex-col gap-5 border-b border-white/10 bg-black p-6 md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}>
          {nav.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="text-sm text-white/70 hover:text-white">{label}</a>)}
          <a href="#contact" onClick={() => setOpen(false)} className="btn">Start a Project</a>
        </nav>
      </div>
    </header>
  );
}
