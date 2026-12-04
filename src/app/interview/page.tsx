import type { Metadata } from "next";
import { InterviewApp } from "@/components/InterviewApp";

export const metadata: Metadata = {
  title: "模擬面試",
  description: "貼上職缺描述，接受喵喵面試官的考驗。",
};

export default function InterviewPage() {
  return <InterviewApp />;
}
