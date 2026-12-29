import Link from "next/link";

// The default Next.js error page uses inline CSS, which our CSP blocks.
export default function NotFound() {
  return (
    <main>
      <header>
        <h1>Page not found</h1>
        <p><Link href="/">Back to George Song’s homepage</Link></p>
      </header>
    </main>
  );
}
