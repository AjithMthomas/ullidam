import type { Metadata } from "next";
import { TrackPage } from "@/components/sections/TrackPage";
import { SERVICE_DETAILS } from "@/data/service-details";
import { getTrack } from "@/data/services";

export const metadata: Metadata = {
  title: SERVICE_DETAILS.lgbtqia.metaTitle,
  description: getTrack("lgbtqia").summary,
};

export default function LgbtqiaTrackPage() {
  return <TrackPage id="lgbtqia" />;
}
