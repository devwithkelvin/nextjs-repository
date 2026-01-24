import Link from "next/link";
export default async function NewsArticle({
  params,
  searchParams,
}: {
  params: Promise<{ articleId: string }>;
  searchParams: Promise<{ lan?: "en" | "es" | "fr" }>;
}) {
  const { articleId } = await params;
  const { lan = "en" } = await searchParams;
  return (
    <div>
      <h1>News article {articleId}</h1>
      <p>reading in {lan}</p>
      <div>
        <Link href={`/articles/${articleId}?lan=en`}>English</Link>
        <Link href={`/articles/${articleId}?lan=es`}>spanish</Link>
        <Link href={`/articles/${articleId}?lan=fr`}>french</Link>
      </div>
    </div>
  );
}
