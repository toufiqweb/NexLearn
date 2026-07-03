"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const {
    data: session,
    isPending, //loading state
    error, //error object
    refetch, //refetch the session
  } = authClient.useSession();

  // console.log(session.user.name);
  
  const links = [
    { name: "Home", href: "/" },
    { name: "Rooms", href: "/rooms" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold">
            <span className="text-indigo-600">Nex</span>
            <span>Learn</span>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="font-medium text-gray-600 transition hover:text-indigo-600"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">

            <button>{session?.user?.name}</button>
            
            <button onClick={()=>  authClient.signOut()}>
              log out
            </button>
            <Link
              href="/login"
              className="rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium transition hover:border-indigo-600 hover:text-indigo-600"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              Register
            </Link>
          </div>

          {/* Mobile Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="border-t py-5 md:hidden">
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <Link key={link.name} href={link.href}>
                  {link.name}
                </Link>
              ))}

              <Link href="/login">Login</Link>
              <Link href="/register">Register</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
