import styles from "./TagList.module.css";

type TagListProps = {
  tags: string[];
  /** Only show this many tags, plus a "+N" count for the rest. */
  limit?: number;
  label?: string;
};

/** A row of small tags, e.g. the technologies used in a project. */
export function TagList({ tags, limit, label = "Tags" }: TagListProps) {
  const visible = limit ? tags.slice(0, limit) : tags;
  const hiddenCount = tags.length - visible.length;

  return (
    <ul role="list" aria-label={label} className={styles.list}>
      {visible.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tag}
        </li>
      ))}
      {hiddenCount > 0 && <li className={styles.tag}>+{hiddenCount}</li>}
    </ul>
  );
}
