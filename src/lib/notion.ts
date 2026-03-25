import { Client } from "@notionhq/client";
import "server-only";

export const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

export const DATABASE_IDS = {
  TRAINING_LOG: process.env.NOTION_TRAINING_LOG_ID || "",
  TRAINING_PLAN: process.env.NOTION_TRAINING_PLAN_ID || "",
  EXERCISE_LIBRARY: process.env.NOTION_EXERCISE_LIBRARY_ID || "",
  BODY_COMP: process.env.NOTION_BODY_COMP_ID || "",
};
