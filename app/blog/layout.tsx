import { Children } from "react";
import Link from "next/link";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <p>all blogs</p>
      {children}
      <Link href="/">back home</Link>
    </>
  );
}
