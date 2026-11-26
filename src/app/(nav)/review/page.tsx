import type { Metadata } from "next";
import { ReviewView } from "@/components/nav/ReviewView";

export const metadata: Metadata = {
  title: "Review",
  description: "Spaced repetition over the questions you got wrong.",
};

export default function Page() {
  return <ReviewView />;
}
