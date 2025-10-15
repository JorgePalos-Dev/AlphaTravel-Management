"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all ${
        scrolled
          ? "bg-white/90 backdrop-blur-sm shadow-md"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-brand-700 tracking-tight"
          onClick={() => setMenuOpen(false)}
        >
          Alpha Travel<span className="text-gray-600">.</span>
        </Link>

        {/* Menú escritorio */}
        <ul className="hidden md:flex space-x-8 text-sm font-semibold text-gray-700">
          <li>
            <Link href="/" className="hover:text-brand-700 transition">
              Inicio
            </Link>
          </li>
          <li>
            <a href="#sobre" className="hover:text-brand-700 transition">
              Sobre Nosotros
            </a>
          </li>
          <li>
            <a href="#destinos" className="hover:text-brand-700 transition">
              Destinos
            </a>
          </li>
          <li>
            <a href="#contacto" className="hover:text-brand-700 transition">
              Contacto
            </a>
          </li>
          <li>
            <Link href="/legal" className="hover:text-brand-700 transition">
              Aviso Legal
            </Link>
          </li>
        </ul>

        {/* Botón hamburguesa */}
        <button
          className="md:hidden flex flex-col justify-center items-center space-y-1 w-8 h-8 focus:outline-none"
          onClick={toggleMenu}
          aria-label="Abrir menú"
        >
          <span
            className={`block h-0.5 w-6 bg-gray-800 transition-transform ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          ></span>
          <span
            className={`block h-0.5 w-6 bg-gray-800 transition-opacity ${
              menuOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block h-0.5 w-6 bg-gray-800 transition-transform ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          ></span>
        </button>
      </nav>

      {/* Menú móvil desplegable */}
      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-md shadow-lg border-t border-gray-200 animate-fade-down">
          <ul className="flex flex-col text-center py-6 text-gray-800 font-medium text-lg space-y-4">
            <li>
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="hover:text-brand-700 transition"
              >
                Inicio
              </Link>
            </li>
            <li>
              <a
                href="#sobre"
                onClick={() => setMenuOpen(false)}
                className="hover:text-brand-700 transition"
              >
                Sobre Nosotros
              </a>
            </li>
            <li>
              <a
                href="#destinos"
                onClick={() => setMenuOpen(false)}
                className="hover:text-brand-700 transition"
              >
                Destinos
              </a>
            </li>
            <li>
              <a
                href="#contacto"
                onClick={() => setMenuOpen(false)}
                className="hover:text-brand-700 transition"
              >
                Contacto
              </a>
            </li>
            <li>
              <Link
                href="/legal"
                onClick={() => setMenuOpen(false)}
                className="hover:text-brand-700 transition"
              >
                Aviso Legal
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
