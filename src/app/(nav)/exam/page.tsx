import type { Metadata } from "next";
import { ExamView } from "@/components/nav/ExamView";

export const metadata: Metadata = {
  title: "Build an exam",
  description: "Pick any set of tests and sit them as one paper, with a fresh random sample drawn each time.",
};

export default function Page() {
  return <ExamView />;
}
