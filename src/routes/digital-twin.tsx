import { createFileRoute } from "@tanstack/react-router";
import { DigitalTwinView } from "@/components/digital-twin-view";
export const Route = createFileRoute("/digital-twin")({
  validateSearch: (s: Record<string, unknown>): { scenario?: string } =>
    typeof s["scenario"] === "string" ? { scenario: s["scenario"] } : {},
  head: () => ({
    meta: [
      { title: "Digital Twin — EcoSentinel" },
      { name: "description", content: "Explore an interactive mangrove sensor simulation." },
      { property: "og:title", content: "Digital Twin — EcoSentinel" },
      {
        property: "og:description",
        content: "Adjust environmental conditions and explore the mangrove response.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Twin,
});
function Twin() {
  const { scenario } = Route.useSearch();
  return <DigitalTwinView key={scenario ?? "normal"} scenario={scenario ?? "normal"} />;
}
