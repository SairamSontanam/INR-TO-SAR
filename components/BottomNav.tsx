"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Radio,
  LineChart,
  ArrowLeftRight,
  Calculator,
  History,
  Settings,
} from "lucide-react";

const items = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/live", label: "Live", icon: Radio },
  { href: "/charts", label: "Charts", icon: LineChart },
  { href: "/compare", label: "Compare", icon: ArrowLeftRight },
  { href: "/investment", label: "Invest", icon: Calculator },
  { href: "/history", label: "History", icon: History },
  { href: "/settings", label: "Settings", icon: Settings },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-md border-t border-border-light bg-paper/95 backdrop-blur dark:border-border-dark dark:bg-ink/95">
      <ul className="grid grid-cols-7 text-[10px]">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                className={`flex flex-col items-center gap-1 py-2 ${
                  active
                    ? "text-gold-deep dark:text-gold-bright"
                    : "text-ink/50 dark:text-paper/50"
                }`}
              >
                <Icon size={18} strokeWidth={active ? 2.4 : 1.8} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
