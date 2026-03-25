import { Exercise } from "@/lib/types";
import styles from "./ExerciseList.module.css";
import clsx from "clsx";

export function ExerciseList({ exercises }: { exercises: Exercise[] }) {
  // Take only the first 5 exercises to not clutter the dashboard
  const displayExercises = exercises.slice(0, 5);

  return (
    <div className={clsx("glass-panel", styles.container)}>
      <div className={styles.header}>
        <h2>健身動作庫 (Recent Exercises)</h2>
        <span className={styles.count}>{exercises.length} Total</span>
      </div>
      
      <div className={styles.list}>
        {displayExercises.map((ex) => (
          <div key={ex.id} className={styles.item}>
            <div className={styles.itemHeader}>
              <span className={styles.title}>{ex.title}</span>
              <span className={styles.type}>{ex.type}</span>
            </div>
            
            <div className={styles.tags}>
              {ex.bodyParts.map((bp) => (
                <span key={bp} className={clsx("glass-pill", styles.tag)}>
                  {bp}
                </span>
              ))}
            </div>

            {ex.equipment && (
              <div className={styles.equipment}>
                <span>Equipment: {ex.equipment}</span>
              </div>
            )}
            
            {ex.notes && (
              <p className={styles.notes}>{ex.notes}</p>
            )}
          </div>
        ))}
      </div>
      
      {exercises.length > 5 && (
        <button className={styles.viewAllBtn}>
          View all exercises
        </button>
      )}
    </div>
  );
}
