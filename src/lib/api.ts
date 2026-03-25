import "server-only";
import { notion, DATABASE_IDS } from "./notion";
import { TrainingLog, Exercise, BodyComp, TrainingPlan } from "./types";

const getProperty = (page: any, propName: string) => page.properties[propName];

async function queryDatabase(databaseId: string, body: any = {}) {
  const res = await fetch(`https://api.notion.com/v1/databases/${databaseId}/query`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.NOTION_API_KEY}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store", // Prevents Next.js from caching expiring S3 picture URLs!
  });
  if (!res.ok) {
    console.error("Notion Query Error:", await res.text());
    throw new Error(`Failed to query database ${databaseId}`);
  }
  return res.json();
}

export async function getRecentWorkouts(): Promise<TrainingLog[]> {
  if (!DATABASE_IDS.TRAINING_LOG) return [];
  
  try {
    const response = await queryDatabase(DATABASE_IDS.TRAINING_LOG, {
      sorts: [{ property: "日期", direction: "descending" }],
      page_size: 10,
    });

    return response.results.map((page: any) => {
      const p = page.properties;
      return {
        id: page.id,
        title: p["名稱"]?.title?.[0]?.plain_text || "Unknown Workout",
        date: p["日期"]?.created_time || p["日期"]?.date?.start || "",
        volume: p["今日總容積(kg)"]?.formula?.number || 0,
        fatigue: p["心得/疲勞度"]?.number || 0,
        rating: p["評價"]?.formula?.string || "",
        weight: p["重量"]?.number || null,
        sets: p["組數"]?.number || null,
        distance: p["活動距離(km)"]?.number || null,
        category: p["類別"]?.select?.name || "未知",
        exercisesString: p["動作清單"]?.formula?.string || "",
        status: p["狀態"]?.select?.name || "",
      };
    });
  } catch (error) {
    console.error("Error fetching workouts:", error);
    return [];
  }
}

export async function getExercises(): Promise<Exercise[]> {
  if (!DATABASE_IDS.EXERCISE_LIBRARY) return [];
  
  try {
    const response = await queryDatabase(DATABASE_IDS.EXERCISE_LIBRARY);

    return response.results.map((page: any) => {
      const p = page.properties;
      return {
        id: page.id,
        title: p["動作名稱"]?.title?.[0]?.plain_text || "Unknown Exercise",
        bodyParts: p["訓練部位"]?.multi_select?.map((s: any) => s.name) || [],
        type: p["動作類型"]?.select?.name || "",
        equipment: p["器材"]?.select?.name || "",
        notes: p["筆記/建議"]?.rich_text?.map((t: any) => t.plain_text).join("") || "",
      };
    });
  } catch (error) {
    console.error("Error fetching exercises:", error);
    return [];
  }
}

export async function getBodyComps(): Promise<BodyComp[]> {
  if (!DATABASE_IDS.BODY_COMP) return [];
  
  try {
    const response = await queryDatabase(DATABASE_IDS.BODY_COMP, {
      sorts: [{ property: "日期", direction: "ascending" }],
    });

    return response.results.map((page: any) => {
      const p = page.properties;
      const fileObj = p["照片"]?.files?.[0];
      const extractedUrl = fileObj ? (fileObj.file?.url || fileObj.external?.url || null) : null;
      
      return {
        id: page.id,
        weight: p["體重"]?.number || 0,
        date: p["日期"]?.date?.start || page.created_time || new Date().toISOString(),
        photoUrl: extractedUrl,
      };
    });
  } catch (error) {
    console.error("Error fetching body comp:", error);
    return [];
  }
}

export async function getTrainingPlans(): Promise<TrainingPlan[]> {
  if (!DATABASE_IDS.TRAINING_PLAN) return [];
  
  try {
    const response = await queryDatabase(DATABASE_IDS.TRAINING_PLAN);

    return response.results.map((page: any) => {
      const p = page.properties;
      return {
        id: page.id,
        title: p["名稱"]?.title?.[0]?.plain_text || "Unknown Plan",
        frequency: p["頻率"]?.select?.name || "",
      };
    });
  } catch (error) {
    console.error("Error fetching plans:", error);
    return [];
  }
}
