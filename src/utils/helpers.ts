import { v4 as uuidv4 } from "uuid";

export const generateId = (prefix: string = ""): string => {
  const uuid = uuidv4().replace(/-/g, "").substring(0, 12);
  return prefix ? `${prefix}_${uuid}` : uuid;
};

export const formatDateOnly = (date: Date): string => {
  return date.toISOString().split("T")[0];
};

export const getDayName = (date: Date): string => {
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  return days[date.getDay()];
};

export const eventTypeLabels: Record<string, string> = {
  mimbar_subuh: "Mimbar Subuh",
  samudra: "Samudra",
  rpl: "RPL",
};

export const mealTypeLabels: Record<string, string> = {
  takjil: "Takjil (Buka Puasa)",
  sahur: "Sahur",
};
