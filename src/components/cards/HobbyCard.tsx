import type { Hobby } from "@/content/types";
import { hobbyStatus } from "@/content/hobbies";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import styles from "./cards.module.css";

/** Something you do outside of work. */
export function HobbyCard({ hobby }: { hobby: Hobby }) {
  const status = hobbyStatus[hobby.status];

  return (
    <Card>
      <div className={styles.meta}>
        <Badge tone={status.tone}>{status.label}</Badge>
        {hobby.since && <span>Since {hobby.since}</span>}
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{hobby.name}</h3>
        <p className={styles.description}>{hobby.description}</p>
      </div>

      {hobby.current && (
        <div className={styles.footer}>
          <p className={styles.label}>Right now</p>
          <ul className={styles.notes}>
            {hobby.current.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}
