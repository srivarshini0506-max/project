import type { Timestamp } from "firebase/firestore";

export interface Recipe {
  id: string;
  name: string;
  ingredients: string[];
  instructions: string[];
  assignedDates: string[]; // YYYY-MM-DD format
  createdAt: Timestamp;
}
