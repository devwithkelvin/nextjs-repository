import Link from "next/link";
export default function Home() {
  return (
    <div>
      <h1>Hello World!</h1>
      <Link href="/blog">blog</Link> <br />
      <Link href="/products">products</Link>
    </div>
  );
}
