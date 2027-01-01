"use client";

import { Penny } from "@/components/penny";

export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div role="alert" className="wrap flex flex-col items-center py-20 text-center">
      <Penny mood="thinking" className="size-32" />
      <h1 className="mt-6 text-4xl">This page stopped working</h1>
      <p className="mt-4 text-lg text-muted">Lessons you&apos;ve finished are still saved. If trying again doesn&apos;t help, reload the page.</p>
      <button type="button" onClick={() => retry()} className="btn btn-primary mt-8">Try again</button>
    </div>
  );
}
