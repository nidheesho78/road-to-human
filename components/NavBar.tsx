"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [["/", "Today"], ["/calendar", "Calendar"], ["/stats", "Stats"], ["/profile", "Profile"]];

export default function NavBar() {
  const path = usePathname();
  return (
    <nav className="glass fixed inset-x-3 bottom-3 z-10 mx-auto flex max-w-md gap-1 rounded-full p-1.5">
      {LINKS.map(([href, label]) => (
        <Link key={href} href={href}
          className={`flex-1 rounded-full py-3 text-center text-sm font-semibold ${path === href ? "bg-orange-300 text-indigo-950" : "text-white/70"}`}>
          {label}
        </Link>
      ))}
    </nav>
  );
}