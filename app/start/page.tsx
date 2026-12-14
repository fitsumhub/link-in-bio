import type { Metadata } from "next";
import { Onboarding } from "@/components/onboarding";
import "../builder.css";

export const metadata: Metadata = {
  title: "Build your Liinks page",
  description:
    "Claim your link, pick a theme and add your links in about a minute. Free to build, live in minutes.",
};

export default function StartPage() {
  return <Onboarding />;
}
