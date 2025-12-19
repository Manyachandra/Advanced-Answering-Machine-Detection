"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      name: "Make Call",
      href: "/dashboard#dial",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
    },
    {
      name: "Call History",
      href: "/dashboard#history",
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-gradient-to-b from-blue-900 via-blue-800 to-blue-900 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 shadow-2xl transition-transform border-r border-blue-700 dark:border-gray-700">
      <div className="flex h-full flex-col overflow-y-auto px-3 py-4">
        {/* Logo */}
        <div className="mb-8 mt-4 flex items-center space-x-3 px-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 dark:bg-indigo-600 text-white shadow-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white dark:text-gray-100">AMD System</h2>
            <p className="text-xs text-blue-200 dark:text-gray-400">Telephony</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center space-x-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-blue-500 dark:bg-indigo-600 text-white shadow-lg"
                    : "text-blue-100 dark:text-gray-300 hover:bg-blue-700/50 dark:hover:bg-gray-700/50 hover:text-white dark:hover:text-white"
                }`}
              >
                <span className={isActive ? "text-white" : "text-blue-300 dark:text-gray-400 group-hover:text-white"}>
                  {item.icon}
                </span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="mt-auto border-t border-blue-700/50 dark:border-gray-700/50 pt-4">
          <div className="rounded-lg bg-blue-800/30 dark:bg-gray-800/50 p-4">
            <p className="text-xs font-semibold text-blue-200 dark:text-gray-300">Quick Stats</p>
            <div className="mt-2 space-y-1">
              <div className="flex justify-between text-xs text-blue-300 dark:text-gray-400">
                <span>Total Calls</span>
                <span className="font-semibold">-</span>
              </div>
              <div className="flex justify-between text-xs text-blue-300 dark:text-gray-400">
                <span>Success Rate</span>
                <span className="font-semibold">-</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

