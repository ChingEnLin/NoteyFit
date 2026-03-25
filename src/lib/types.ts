export type BodyPart = string;
export type ExerciseType = string;
export type Category = "重訓" | "有氧" | string;

export interface TrainingLog {
  id: string;
  title: string;
  date: string;
  volume: number;
  fatigue: number;
  rating: string;
  weight: number | null;
  sets: number | null;
  distance: number | null;
  category: Category;
  exercisesString: string;
  status: string;
}

export interface Exercise {
  id: string;
  title: string;
  bodyParts: BodyPart[];
  type: ExerciseType;
  equipment: string;
  notes: string;
}

export interface BodyComp {
  id: string;
  weight: number;
  date: string;
  photoUrl: string | null;
}

export interface TrainingPlan {
  id: string;
  title: string;
  frequency: string;
}
