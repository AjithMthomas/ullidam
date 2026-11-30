import type { Metadata } from "next";
import { TrackPage } from "@/components/sections/TrackPage";
import { SERVICE_DETAILS } from "@/data/service-details";
import { getTrack } from "@/data/services";

export const metadata: Metadata = {
  title: SERVICE_DETAILS.couples.metaTitle,
  description: getTrack("couples").summary,
};

export default function CouplesTrackPage() {
  return <TrackPage id="couples" />;
}
