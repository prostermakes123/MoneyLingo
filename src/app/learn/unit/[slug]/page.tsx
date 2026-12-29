import type { Metadata } from "next";
import { UnitPath } from "@/components/unit-path";
import { path } from "@/content";

export const dynamicParams = false;

export const generateStaticParams = () => path.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/learn/unit/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: path.find((unit) => unit.slug === slug)?.title };
}

export default async function UnitPage({ params }: PageProps<"/learn/unit/[slug]">) {
  return <UnitPath path={path} slug={(await params).slug} />;
}
