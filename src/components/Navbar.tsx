"use client";

import { useState } from "react";
import Image from "next/image";

const navLinks = [
  { href: "#home", label: "home" },
  { href: "#about", label: "about" },
  { href: "#projects", label: "projects" },
  { href: "#experience", label: "experience" },
  { href: "#contact", label: "contact" },
];

// Only the mobile menu needs client state; links scroll smoothly via the
// scroll-behavior rule in globals.css
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
      <nav className="z-20 fixed top-4 sm:top-6 left-1/2 transform -translate-x-1/2 px-4 sm:px-8 py-3 flex items-center justify-between w-[90%] sm:w-[70%] lg:w-[55%] h-14 sm:h-16 rounded-full border border-white/20 bg-white/1 backdrop-blur-sm font-semibold shadow-[inset_1px_0.5px_2px_rgba(255,255,255,0.9)]">
        {/* Logo */}
        <Image
          src="/assets/logo-transparent.svg"
          alt="Logo"
          width={100}
          height={100}
          className="w-[75px] h-auto sm:w-[105px]"
        />

        {/* Desktop Links */}
        <ul className="hidden lg:flex gap-3 lg:gap-4 text-white font-semibold text-[14px]">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="flex items-center hover:underline hover:text-my-primary"
              >
                <span className="text-my-primary text-[16px] lg:text-[18px] mr-1">
                  #
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Hamburger for tablets and below */}
        <button
          className="lg:hidden fixed top-4 right-6 z-50 text-white"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>

        {/* Mobile dropdown */}
        <ul
          id="mobile-menu"
          className={`z-50 lg:hidden fixed top-16 right-4 w-[92%] bg-bg-dark border border-my-primary/40 backdrop-blur-md rounded-xl p-4 flex flex-col gap-4 text-white font-semibold transition-all duration-300 overflow-hidden ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 invisible"
          }`}
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="flex items-center hover:underline hover:text-my-primary"
                onClick={() => setIsOpen(false)}
              >
                <span className="text-my-primary text-[18px] mr-1">#</span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
