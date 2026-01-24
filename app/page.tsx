import Link from "next/link";
export default function Home() {
  return (
    <div>
      <h1>Hello World!</h1>
      <Link href="/blog">blog</Link> <br />
      <Link href="/products">products</Link>
      <Link href="/articles/braking-news-123?lang=en">Read in english</Link>
      <Link href="/articles/braking-news-123?lang=fr">Read in french</Link>
    </div>
  );
}
