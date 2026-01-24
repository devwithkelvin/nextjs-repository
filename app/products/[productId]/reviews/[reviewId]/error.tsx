"use client";
export default function ErrorBoundary({ error }: { error: Error }) {
  return (
    <div>
      <p>hello {error.message}</p>
    </div>
  );
}
//in this file you can recieve the error message in an error prop and show it to the user in production
