import { Metadata } from "next";
import { Work } from "./Work";

export const metadata: Metadata = {
  title: "work",
  description: "Isabela Müller menu",
};

export default function Page() {
  return <Work />;
}
