import { z } from "zod";

export const searchSchema = z.object({
  destination: z.string().min(1, "Destination is required"),
  checkIn: z.string().min(1, "Check-in date is required"),
  checkOut: z.string().min(1, "Check-out date is required"),
  rooms: z.number().min(1, "At least 1 room is required"),
  adults: z.number().min(1, "At least 1 adult is required"),
  children: z.number().min(0, "Children cannot be negative"),
});

export type SearchData = z.infer<typeof searchSchema>;
