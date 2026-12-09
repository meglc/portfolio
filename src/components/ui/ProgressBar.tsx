import styles from "./ProgressBar.module.css";

type ProgressBarProps = {
  /** 0–100 */
  value: number;
  label: string;
};

export function ProgressBar({ value, label }: ProgressBarProps) {
  const percent = Math.min(100, Math.max(0, value));

  return (
    <div className={styles.wrapper}>
      <div className={styles.meta}>
        <span>Progress</span>
        <span>{percent}%</span>
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-label={label}
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
