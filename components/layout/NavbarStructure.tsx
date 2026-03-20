"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

interface HeaderProps {
  items: NavItem[];
}

export default function NavbarStructure({ items }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        
        {/* ================= LOGO ================= */}
        <Link href="/" className="flex items-center">
          <Image
            src="/company.png"
            alt="Logo"
            width={120}
            height={32}
            priority
          />
        </Link>

        {/* ================= DESKTOP NAV ================= */}
        <nav className="hidden sm:flex items-center gap-10">
          {items.map((item) => (
            <div key={item.label} className="relative group">
              
              <Link
                href={item.href}
                className="relative inline-flex items-center py-3 text-sm font-medium text-gray-700"
              >
                {item.label}
                <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-gray-600 transition-all duration-300 group-hover:w-full"></span>
              </Link>

              {item.children && (
                <div className="absolute left-0 top-full w-56 rounded-md border border-gray-200 bg-white shadow-lg opacity-0 invisible transition-all duration-200 group-hover:opacity-100 group-hover:visible">
                  <div className="flex flex-col p-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block w-full rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* ================= DESKTOP HELP BUTTON ================= */}
        <div className="hidden sm:block">
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-black px-5 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
          >
            <Image
              src="/icon.svg"
              alt="icon"
              width={25}
              height={25}
              className="invert"
            />
            Learn
          </a>
        </div>

        {/* ================= MOBILE HAMBURGER ================= */}
        <button
          className="sm:hidden group p-2"
          onClick={() => setOpen(!open)}
        >
          <div className="space-y-1">
            <span className="block h-0.5 w-6 bg-black transition-all duration-300 group-hover:bg-blue-600 group-hover:w-7" />
            <span className="block h-0.5 w-6 bg-black transition-all duration-300 group-hover:bg-blue-600" />
            <span className="block h-0.5 w-6 bg-black transition-all duration-300 group-hover:bg-blue-600 group-hover:w-7" />
          </div>
        </button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {open && (
        <div className="border-t border-gray-200 bg-white sm:hidden">
          <div className="flex flex-col gap-4 px-6 py-4">
            {items.map((item) => (
              <div key={item.label} className="flex flex-col">
                
                <div className="flex items-center justify-between">
                  
                  <Link
                    href={item.href}
                    className="block py-2 text-sm font-medium text-gray-800"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>

                  {item.children && (
                    <button
                      onClick={() =>
                        setMobileDropdown(
                          mobileDropdown === item.label ? null : item.label
                        )
                      }
                      className="group p-2 transition"
                    >
                      <Image
                        src="/navbar/arrow-big-right.svg"
                        alt="Expand"
                        width={16}
                        height={16}
                        className={`transition-all duration-200 group-hover:scale-110 group-hover:opacity-80 ${
                          mobileDropdown === item.label
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {item.children &&
                  mobileDropdown === item.label && (
                    <div className="mt-2 flex flex-col gap-2 pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          className="block rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          onClick={() => setOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            {/* ================= MOBILE HELP BUTTON ================= */}
            <a
              href="https://sos.splashtop.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-black px-5 py-2 text-sm font-medium text-white"
              onClick={() => setOpen(false)}
            >
              <Image
                src="/navbar/shield-alert.svg"
                alt="Help icon"
                width={20}
                height={20}
                className="invert"
              />
              Learn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}