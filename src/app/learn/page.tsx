import type { Metadata } from "next";
import { UnitPath } from "@/components/unit-path";
import { path } from "@/content";

export const metadata: Metadata = { title: "Learn" };

export default function LearnPage() {
  return <UnitPath path={path} />;
}
