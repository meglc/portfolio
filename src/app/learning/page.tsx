import type { Metadata } from "next";
import { learning, learningStatus } from "@/content/learning";
import type { LearningStatus } from "@/content/types";
import { LearningCard } from "@/components/cards/LearningCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Learning",
  description: "Courses, books and skills I'm working on right now.",
};

/** The order the status groups appear on the page. */
const statusOrder = Object.keys(learningStatus) as LearningStatus[];

/** Learning page. Content comes from src/content/learning.ts. */
export default function LearningPage() {
  return (
    <div className="container">
      <PageHeader
        eyebrow="Learning"
        title="What I'm learning"
        description="I like learning in public. Here's what I'm studying now, what's up next, and what I've finished."
      />

      {statusOrder.map((status) => {
        const group = learning.filter((item) => item.status === status);
        if (group.length === 0) return null;

        return (
          <Section key={status} title={learningStatus[status].label}>
            <div className="card-grid">
              {group.map((item) => (
                <LearningCard key={item.title} item={item} />
              ))}
            </div>
          </Section>
        );
      })}
    </div>
  );
}
