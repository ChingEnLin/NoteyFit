import { ReactNode } from "react";
import styles from "./MetricCard.module.css";
import clsx from "clsx";

interface MetricCardProps {
  title: string;
  value: string;
  trend: string;
  icon: ReactNode;
  className?: string;
}

export function MetricCard({ title, value, trend, icon, className }: MetricCardProps) {
  return (
    <div className={clsx("glass-panel", styles.card, className)}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <div className={styles.iconWrapper}>{icon}</div>
      </div>
      <div className={styles.content}>
        <h3 className={styles.value}>{value}</h3>
        <span className={styles.trend}>{trend}</span>
      </div>
    </div>
  );
}
