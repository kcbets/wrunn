import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";

export const metadata: Metadata = {
  title: "wrunn — Meaningful reporting for brand activations",
};

export default function Page() {
  return <HomePage />;
}
