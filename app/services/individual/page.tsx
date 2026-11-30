import type { Metadata } from "next";
import { TrackPage } from "@/components/sections/TrackPage";
import { SERVICE_DETAILS } from "@/data/service-details";
import { getTrack } from "@/data/services";

export const metadata: Metadata = {
  title: SERVICE_DETAILS.individual.metaTitle,
  description: getTrack("individual").summary,
};

export default function IndividualTrackPage() {
  return <TrackPage id="individual" />;
}
