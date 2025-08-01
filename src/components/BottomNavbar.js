"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, TrendingUp, Bookmark, User, Search } from "lucide-react";

export default function BottomNavbar() {
  const pathname = usePathname();

  const navItems = [
    {
      name: "Home",
      href: "/feed",
      icon: Home,
      active: pathname === "/feed",
    },
    {
      name: "Trending",
      href: "/trending",
      icon: TrendingUp,
      active: pathname === "/trending",
    },
    {
      name: "Search",
      href: "/search",
      icon: Search,
      active: pathname === "/search",
    },
    {
      name: "Saved",
      href: "/saved",
      icon: Bookmark,
      active: pathname === "/saved",
    },
    {
      name: "Profile",
      href: "/profile",
      icon: User,
      active: pathname === "/profile",
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 px-4 py-2 safe-area-bottom">
      <div className="flex justify-around items-center">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                item.active
                  ? "text-purple-600 bg-purple-50"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              <Icon
                className={`h-6 w-6 ${
                  item.active ? "text-purple-600" : "text-gray-500"
                }`}
              />
              <span
                className={`text-xs mt-1 font-medium ${
                  item.active ? "text-purple-600" : "text-gray-500"
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
