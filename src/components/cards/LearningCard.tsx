import type { LearningItem } from "@/content/types";
import { learningStatus } from "@/content/learning";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icons";
import { ProgressBar } from "@/components/ui/ProgressBar";
import styles from "./cards.module.css";

/** A course, book or skill you're learning. */
export function LearningCard({ item }: { item: LearningItem }) {
  const status = learningStatus[item.status];

  return (
    <Card>
      <div className={styles.meta}>
        <span className={styles.kind}>{item.kind}</span>
        <Badge tone={status.tone}>{status.label}</Badge>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{item.title}</h3>
        {item.provider && <p className={styles.subtitle}>{item.provider}</p>}
        <p className={styles.description}>{item.description}</p>
      </div>

      {item.notes && (
        <ul className={styles.notes}>
          {item.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      )}

      {(item.progress !== undefined || item.date || item.link) && (
        <div className={styles.footer}>
          {item.progress !== undefined && (
            <ProgressBar value={item.progress} label={`${item.title} progress`} />
          )}
          {(item.date || item.link) && (
            <div className={styles.meta}>
              {item.date && <span>{item.date}</span>}
              {item.link && (
                <a href={item.link} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  Learn more <Icon name="arrowUpRight" size={14} />
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
