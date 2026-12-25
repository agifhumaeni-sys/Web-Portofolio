// src/components/Navbar.tsx
"use client"

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IoLogOutOutline } from "react-icons/io5";
import { LuShoppingCart, LuUser, LuMail, } from "react-icons/lu";
import Navlink from "./navlink";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();
  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
      {/* Hapus flex-wrap, tambahin flex-nowrap biar selalu 1 baris */}
      <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-between gap-4 px-4 py-3">
        {/* Logo + Brand */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/logo.webp"
            width={128}
            height={49}
            alt="Omnira Lab logo"
            priority
            className="h-10 w-auto object-contain md:h-12"
          />
          <span className="whitespace-nowrap text-lg font-bold uppercase tracking-widest text-[#172638] md:text-xl">
            OMNIRA LAB
          </span>
        </Link>
        <Navlink />
        {/* Aksi kanan (Desktop) */}
        <div className="hidden shrink-0 items-center gap-2 md:flex ">
          <Link
            href="/cart"
            aria-label="Keranjang"
            className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 hover:text-[#E87532]"
          >
            <LuShoppingCart className="h-5 w-5" />
          </Link>
          <Link
            href="/kontak"
            aria-label="Kontak"
            className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 hover:text-[#E87532]"
          >
            <LuMail className="h-5 w-5" />
          </Link>
          {session ? (
            <button
              type="button"
              aria-label="Sign Out"
              onClick={() => {
                setOpen(false);
                signOut();
              }}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#263B55] p-1.5 text-white transition hover:bg-[#E87532]"
            >
              <IoLogOutOutline className="h-5 w-5" />
            </button>
          ) : (
            <Link
              href="/signin"
              aria-label="Sign In"
              onClick={() => setOpen(false)}
              className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-[#263B55] p-1.5 text-white transition hover:bg-[#E87532]"
            >
              <LuUser className="h-5 w-5" />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
