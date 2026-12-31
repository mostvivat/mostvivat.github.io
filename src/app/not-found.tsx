import Link from "next/link";
import { CircleHelp } from "lucide-react";

export default function NotFound() {
  return (
    <main className="wrap missing" id="main" tabIndex={-1}>
      <CircleHelp size={44} />
      <p>404</p>
      <h1>Page not found</h1>
      <p>This address doesn’t match a page in my portfolio.</p>
      <Link className="button primary" href="/">Back to home</Link>
    </main>
  );
}
