import type { Metadata } from "next";
import { CustomExamRunner } from "@/components/quiz/CustomExamRunner";

export const metadata: Metadata = {
  title: "Custom exam",
  description: "A paper drawn from the tests you selected.",
};

export default function Page() {
  return <CustomExamRunner />;
}
