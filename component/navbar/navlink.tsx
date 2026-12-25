"use client";

import clsx from "clsx";
import Link from "next/link";
import { useState } from "react";
import { IoClose, IoLogOutOutline, IoMenu } from "react-icons/io5";
import { LuMail, LuShoppingCart, LuUser } from "react-icons/lu";
import { useSession, signOut } from "next-auth/react";

const navItems = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Produk", href: "/produk" },
  { label: "Projek", href: "/projek" },
  { label: "Insight", href: "/insight" },
  { label: "About Us", href: "/about" },
];
const navItemsAdmin = [
  { label: "Admin", href: "/admin" },
];

export default function Navlink() {
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();

  console.log({
    user: session?.user,
    role: session?.user?.role,
  });
  return (
    <div className="flex shrink-0 items-center gap-1.5">
      {/* Aksi cepat mobile: nempel di kiri tombol hamburger, hilang di md: */}
      <div className="flex items-center gap-1 md:hidden">
        <Link
          href="/cart"
          aria-label="Keranjang"
          onClick={() => setOpen(false)}
          className="rounded-lg p-1.5 text-slate-700 transition hover:bg-slate-100 hover:text-[#E87532]"
        >
          <LuShoppingCart className="h-5 w-5" />
        </Link>
        <Link
          href="/kontak"
          aria-label="Kontak"
          onClick={() => setOpen(false)}
          className="hidden rounded-lg p-1.5 text-slate-700 transition hover:bg-slate-100 hover:text-[#E87532] sm:inline-flex"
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

      {/* Tombol Hamburger (Mobile) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
        className="inline-flex cursor-pointer items-center justify-center rounded-md p-2 text-gray-600 hover:bg-gray-100 md:hidden"
      >
        {!open ? <IoMenu className="size-7" /> : <IoClose className="size-7" />}
      </button>

      {/* Menu: di mobile ngambang di bawah header (absolute), di desktop sejajar (md:static) */}
      <nav
        className={clsx(
          "absolute inset-x-0 top-full border-b border-slate-200 bg-white shadow-md md:static md:block md:w-auto md:border-0 md:bg-transparent md:shadow-none",
          open ? "block" : "hidden",
        )}
      >
        <ul className="flex flex-col p-4 text-sm font-semibold uppercase md:flex-row md:items-center md:gap-6 md:p-0">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-gray-900 transition hover:bg-slate-50 hover:text-[#E87532] md:p-0 md:hover:bg-transparent"
              >
                {item.label}
              </Link>
            </li>
          ))}
          {session?.user?.role?.toLowerCase() === "admin" && (
            <>
              {navItemsAdmin.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-3 py-2 text-gray-900 transition hover:bg-slate-50 hover:text-[#E87532] md:p-0 md:hover:bg-transparent"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </>
          )}
        </ul>
      </nav>
    </div>
  );
}
