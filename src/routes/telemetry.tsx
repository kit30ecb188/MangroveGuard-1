import { createFileRoute } from "@tanstack/react-router";
import { TelemetryView } from "@/components/telemetry-view";
export const Route = createFileRoute("/telemetry")({
  head: () => ({
    meta: [
      { title: "Field Telemetry — EcoSentinel" },
      {
        name: "description",
        content: "Explore demonstration mangrove water and soil sensor readings.",
      },
      { property: "og:title", content: "Field Telemetry — EcoSentinel" },
      {
        property: "og:description",
        content: "A clearer view of mangrove health beneath the surface.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TelemetryView,
});
