import { TrainingLog } from "@/lib/types";
import styles from "./WorkoutCard.module.css";
import { Calendar, Activity, Zap } from "lucide-react";
import clsx from "clsx";

export function WorkoutCard({ workout }: { workout: TrainingLog }) {
  return (
    <div className={clsx("glass-panel", styles.card)}>
      <div className={styles.header}>
        <h3 className={styles.title}>{workout.title}</h3>
        <span className={clsx("glass-pill", styles[workout.status === "✅ 已完成" ? "statusComplete" : "statusOther"])}>
          {workout.status || "Unknown"}
        </span>
      </div>
      
      <div className={styles.meta}>
        <div className={styles.metaItem}>
          <Calendar size={14} />
          <span>{new Date(workout.date).toLocaleDateString()}</span>
        </div>
        <div className={styles.metaItem}>
          <Activity size={14} />
          <span>{workout.category}</span>
        </div>
        <div className={styles.metaItem}>
          <Zap size={14} />
          <span>Fatigue: {workout.fatigue}/5</span>
        </div>
      </div>

      <div className={styles.exercises}>
        {workout.exercisesString ? (
          <p>{workout.exercisesString}</p>
        ) : (
          <p className={styles.noExercises}>No specific exercises listed.</p>
        )}
      </div>

      {workout.volume > 0 && (
        <div className={styles.footer}>
          <div className={styles.statBox}>
            <span className={styles.statLabel}>Total Volume</span>
            <span className={styles.statValue}>{workout.volume.toLocaleString()} kg</span>
          </div>
          {workout.rating && (
            <div className={styles.rating}>
              {workout.rating}
            </div>
          )}
        </div>
      )}
      
      {workout.distance !== null && workout.distance > 0 && (
        <div className={styles.footer}>
          <div className={styles.statBox}>
            <span className={styles.statLabel}>Distance</span>
            <span className={styles.statValue}>{workout.distance} km</span>
          </div>
          {workout.rating && (
            <div className={styles.rating}>
              {workout.rating}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
