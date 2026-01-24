import Link from "next/link";
export default function productDetailsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Link href="/products">Back to products</Link>
      {children}
      <p>featured products</p>
    </>
  );
}
