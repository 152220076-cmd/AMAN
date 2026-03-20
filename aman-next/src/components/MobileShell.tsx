import Link from "next/link";
import { SoundToggle } from "@/components/SoundToggle";

const navItems = [
  { href: "/dashboard", label: "Home", icon: "🏠" },
  { href: "/materi", label: "Materi", icon: "📘" },
  { href: "/quiz", label: "Quiz", icon: "🧠" },
  { href: "/leaderboard", label: "Skor", icon: "🏆" },
];

export function MobileShell({
  children,
  active,
}: {
  children: React.ReactNode;
  active: string;
}) {
  return (
    <div className="mobile-shell page-enter px-4 pb-28 pt-4">
      {children}
      <SoundToggle />
      <nav className="animate-nav-up fixed bottom-3 left-1/2 z-50 w-[min(390px,calc(100%-1rem))] -translate-x-1/2 rounded-3xl border border-[#d9e6f5] bg-white/95 px-2 py-2 shadow-lg backdrop-blur">
        <ul className="flex items-center justify-between">
          {navItems.map((item) => {
            const isActive = active === item.href;
            return (
              <li key={item.href}>
                <Link
                  className={`flex flex-col items-center rounded-2xl px-3 py-2 text-xs font-semibold transition duration-300 hover:-translate-y-0.5 ${
                    isActive ? "animate-pop-in bg-[#d9ebff] text-[#275ea8]" : "text-slate-500"
                  }`}
                  href={item.href}
                >
                  <span className={`text-base ${isActive ? "animate-float-soft" : ""}`}>{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
