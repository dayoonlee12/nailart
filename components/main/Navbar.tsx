"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 h-16 border-b border-white/10 bg-black/30 backdrop-blur-md"
    >
      {/* Logo + Text */}
      <Link href="/" className="flex items-center gap-2.5">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/90">
          <Image src="/logo2.png" alt="Thumbart logo" width={32} height={32} />
        </div>
        <span className="text-white font-semibold text-base tracking-tight">
          Thumbart <span className="text-red-400">AI</span>
        </span>
      </Link>

      {/* Center Nav Links */}
      <ul className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-white/55 hover:text-white transition-colors duration-150"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Get Started Button */}
      <Link
        href="/auth"
        className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-semibold transition-all duration-150 hover:scale-105 shadow-md shadow-red-500/20"
      >
        Get Started
      </Link>
    </motion.nav>
  );
}
