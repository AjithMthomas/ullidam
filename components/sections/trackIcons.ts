import { HeartHandshake, Stethoscope, UserRound, UsersRound, type LucideIcon } from "lucide-react";
import type { TrackId } from "@/data/services";

export const TRACK_ICONS: Record<TrackId, LucideIcon> = {
  individual: UserRound,
  psychiatry: Stethoscope,
  couples: UsersRound,
  lgbtqia: HeartHandshake,
};
