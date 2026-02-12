import { v4 as uuidv4 } from "uuid";

export const generateId = (prefix: string = ""): string => {
  const uuid = uuidv4().replace(/-/g, "").substring(0, 12);
  return prefix ? `${prefix}_${uuid}` : uuid;
};

export const formatDateOnly = (date: Date): string => {
  return date.toISOString().split("T")[0];
};
