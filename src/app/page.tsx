import { getRecentWorkouts, getBodyComps, getExercises } from "@/lib/api";
import { WorkoutCard } from "@/components/WorkoutCard";
import { MetricCard } from "@/components/MetricCard";
import { ExerciseList } from "@/components/ExerciseList";
import { BodyCompGallery } from "@/components/BodyCompGallery";
import styles from "./page.module.css";
import { Activity, Dumbbell, Flame, TrendingUp } from "lucide-react";

export default async function Home() {
  const [workouts, bodyComps, exercises] = await Promise.all([
    getRecentWorkouts(),
    getBodyComps(),
    getExercises(),
  ]);

  const latestWeight = bodyComps.length > 0 ? bodyComps[bodyComps.length - 1].weight : 0;
  const totalWorkouts = workouts.length;
  
  // Calculate average fatigue for the latest 10 workouts
  const avgFatigue = workouts.length 
    ? (workouts.reduce((acc, w) => acc + w.fatigue, 0) / workouts.length).toFixed(1)
    : "0";

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className="title-gradient">健身管理中心</h1>
        <p className={styles.subtitle}>Welcome back. Here is your latest fitness overview.</p>
      </header>

      <section className={styles.metricsGrid}>
        <MetricCard 
          icon={<TrendUpIcon />} 
          title="Current Weight" 
          value={`${latestWeight} kg`} 
          trend="+0.5kg this week" 
        />
        <MetricCard 
          icon={<WorkoutIcon />} 
          title="Recent Workouts" 
          value={totalWorkouts.toString()} 
          trend="In the last 30 days" 
        />
        <MetricCard 
          icon={<FatigueIcon />} 
          title="Avg Fatigue" 
          value={`${avgFatigue} / 5`} 
          trend="Steady" 
        />
        <MetricCard 
          icon={<ExerciseIcon />} 
          title="Known Exercises" 
          value={exercises.length.toString()} 
          trend="Library" 
        />
      </section>

      <div className={styles.mainGrid}>
        <section className={styles.logSection}>
          <div className={styles.sectionHeader}>
            <h2>訓練日誌 (Recent Logs)</h2>
          </div>
          <div className={styles.workoutList}>
            {workouts.length > 0 ? (
              workouts.map((workout) => (
                <WorkoutCard key={workout.id} workout={workout} />
              ))
            ) : (
              <p className={styles.emptyState}>No recent workouts found. Add some in Notion!</p>
            )}
          </div>
        </section>

        <section className={styles.sideSection}>
          <BodyCompGallery bodyComps={bodyComps} />
          
          <ExerciseList exercises={exercises} />
        </section>
      </div>
    </div>
  );
}

// Quick icons wrappers
const TrendUpIcon = () => <TrendingUp size={24} color="var(--accent-blue)" />;
const WorkoutIcon = () => <Activity size={24} color="var(--accent-green)" />;
const FatigueIcon = () => <Flame size={24} color="var(--accent-red)" />;
const ExerciseIcon = () => <Dumbbell size={24} color="var(--accent-purple)" />;
