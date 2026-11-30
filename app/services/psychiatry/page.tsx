import type { Metadata } from "next";
import { TrackPage } from "@/components/sections/TrackPage";
import { SERVICE_DETAILS } from "@/data/service-details";
import { getTrack } from "@/data/services";

export const metadata: Metadata = {
  title: SERVICE_DETAILS.psychiatry.metaTitle,
  description: getTrack("psychiatry").summary,
};

export default function PsychiatryTrackPage() {
  return <TrackPage id="psychiatry" />;
}
