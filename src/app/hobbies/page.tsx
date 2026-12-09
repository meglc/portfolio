import type { Metadata } from "next";
import { hobbies } from "@/content/hobbies";
import { HobbyCard } from "@/components/cards/HobbyCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Hobbies",
  description: "What I'm up to outside of code.",
};

/** Hobbies page. Content comes from src/content/hobbies.ts. */
export default function HobbiesPage() {
  return (
    <div className="container">
      <PageHeader
        eyebrow="Hobbies"
        title="Life outside of code"
        description="The things that keep me curious, creative and balanced, and how they're going."
      />

      <Section title="What I'm into">
        <div className="card-grid">
          {hobbies.map((hobby) => (
            <HobbyCard key={hobby.name} hobby={hobby} />
          ))}
        </div>
      </Section>
    </div>
  );
}
