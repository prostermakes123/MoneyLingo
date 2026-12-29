import type { Metadata } from "next";
import { Profile } from "@/components/profile";
import { stops } from "@/content";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <div className="wrap max-w-3xl py-12 sm:py-16">
      <h1 className="text-4xl sm:text-5xl">Your progress</h1>
      <Profile stops={stops} />
    </div>
  );
}
