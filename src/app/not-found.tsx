import Link from "next/link";
import { Penny } from "@/components/penny";

export default function NotFound() {
  return (
    <div className="wrap flex flex-col items-center py-20 text-center">
      <Penny mood="thinking" className="size-32" />
      <h1 className="mt-6 text-4xl">This road doesn&apos;t go anywhere</h1>
      <p className="mt-4 text-lg text-muted">The page may have moved, or the link has a typo.</p>
      <Link href="/" className="btn btn-primary mt-8">Go to the home page</Link>
    </div>
  );
}
