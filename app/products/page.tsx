import Link from "next/link";
export default function productList() {
  return (
    <div>
      <h1>product list</h1>
      <Link href="/products/1">
        <h2>product 1</h2>
      </Link>
      <Link href="/products/2">
        <h2>product 2</h2>
      </Link>
      <Link href="/products/3">
        <h2>product 3</h2>
      </Link>
      <Link href="/">Back home</Link>
    </div>
  );
}
