"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    pathname === path
      ? "text-green-500 font-semibold"
      : "text-gray-300 hover:text-green-500";

  return (
    <nav className="w-full bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* BRAND: LOGO + NAME */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="RootedTechieHub Logo"
            width={36}
            height={36}
            className="rounded-full"
            priority
          />
           <span className="text-red-500">Rooted
          <span className="text-green-500">TechieHub</span>
          </span>
        </Link>

        {/* NAV LINKS */}
        <div className="hidden md:flex gap-8">
          <Link href="/" className={linkClass("/")}>
            Home
          </Link>
          <Link href="/course" className={linkClass("/course")}>
            Course
          </Link>
          <Link href="/about" className={linkClass("/about")}>
            About Us
          </Link>
          <Link href="/contact" className={linkClass("/contact")}>
            Contact
          </Link>
        </div>

        {/* CTA */}
        <Link
          href="/course"
          className="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Join
        </Link>

      </div>
    </nav>
  );
}
