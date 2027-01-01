import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonPlayer } from "@/components/lesson-player";
import { Simulation } from "@/components/simulations";
import { path, stopContent, stops } from "@/content";

// Lessons that aren't written yet have no page.
export const dynamicParams = false;

export const generateStaticParams = () => stops.filter((stop) => stop.ready).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/learn/lesson/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: stops.find((stop) => stop.slug === slug)?.title };
}

export default async function LessonPage({ params }: PageProps<"/learn/lesson/[slug]">) {
  const { slug } = await params;
  const stop = stops.find((s) => s.slug === slug);
  if (stop?.simulation) return <Simulation key={slug} stop={stop} path={path} />;
  const found = stopContent(slug);
  if (!stop || !found) notFound();
  return <LessonPlayer key={slug} stop={stop} path={path} {...found} />;
}
