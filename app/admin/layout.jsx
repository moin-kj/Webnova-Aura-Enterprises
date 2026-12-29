"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase/client";
import {
  FiBarChart2,
  FiBriefcase,
  FiFileText,
  FiGlobe,
  FiGrid,
  FiImage,
  FiMenu,
  FiSettings,
  FiUsers,
  FiX,
} from "react-icons/fi";

const navItems = [
  { label: "Overview", href: "/admin", icon: FiGrid },
  { label: "Enquiries", href: "/admin/enquiries", icon: FiFileText },
  { label: "Page Content", href: "/admin/content", icon: FiGlobe },
  { label: "Services", href: "/admin/services", icon: FiBriefcase },
  { label: "Portfolio", href: "/admin/portfolio", icon: FiImage },
  { label: "SEO Settings", href: "/admin/seo", icon: FiBarChart2 },
  { label: "Admin Users", href: "/admin/users", icon: FiUsers },
  { label: "Settings", href: "/admin/settings", icon: FiSettings },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const signOut = async () => {
    await supabase.auth.signOut();
    router.replace("/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#F4F7F5] text-[#111827] lg:flex">
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-white/10 bg-[#0D1F17] text-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[92px] items-center justify-between border-b border-white/10 px-6">
          <Link href="/admin" className="text-[19px] font-extrabold">
            Design<span className="text-[#20B15A]">AGENCY</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 lg:hidden"
            aria-label="Close menu"
          >
            <FiX />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {navItems.map(({ label, href, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-[14px] font-medium transition-colors ${
                  active
                    ? "bg-[#20B15A] text-white"
                    : "text-white/65 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                <Icon className="text-[19px]" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="m-4 rounded-2xl border border-white/10 bg-white/[0.05] p-4">
          <p className="text-[12px] text-white/50">Signed in as</p>
          <button
            type="button"
            onClick={signOut}
            className="mt-2 w-full rounded-lg border border-white/10 px-3 py-2 text-[13px] font-semibold text-white/80 hover:bg-white/10"
          >
            Sign out
          </button>
        </div>
      </aside>

      {menuOpen && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
        />
      )}

      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex h-[92px] items-center justify-between border-b border-black/[0.06] bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-xl border border-black/10 lg:hidden"
              aria-label="Open menu"
            >
              <FiMenu />
            </button>
            <div>
              <p className="text-[12px] text-black/45">Webnova Aura Enterprises</p>
              <h1 className="text-[18px] font-bold sm:text-[20px]">Owner Dashboard</h1>
            </div>
          </div>
          <Link
            href="/"
            className="rounded-xl border border-[#20B15A] px-4 py-2.5 text-[13px] font-semibold text-[#20B15A] transition-colors hover:bg-[#20B15A] hover:text-white"
          >
            View Website
          </Link>
        </header>
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
