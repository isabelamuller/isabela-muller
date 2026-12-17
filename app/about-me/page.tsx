import { Metadata } from "next";
import { AboutMe } from "./AboutMe";

export const metadata: Metadata = {
  title: "about me",
  description: "Isabela Müller about me",
};

export default function Page() {
  return <AboutMe />;
}
