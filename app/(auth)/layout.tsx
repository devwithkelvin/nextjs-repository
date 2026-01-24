"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function Layout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { name: "register", href: "/register", id: 1 },
    { name: "login", href: "/login", id: 2 },
    { name: "forgot-password", href: "/forgot-password", id: 3 },
  ];
  const pathName = usePathname();
  console.log(pathName);
  return (
    <div>
      {/* navigation */}
      <div>
        {navItems.map((item) => {
          return (
            <Link key={item.id} href={`${item.href}`}>
              {item.name}
            </Link>
          );
        })}
      </div>
      {children}
    </div>
  );
}
