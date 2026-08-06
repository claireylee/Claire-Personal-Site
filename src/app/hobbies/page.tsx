import type { Metadata } from "next";
import { Hobbies } from "@/components/Hobbies";

export const metadata: Metadata = {
  title: "Hobbies",
};

export default function HobbiesPage() {
  return <Hobbies />;
}
