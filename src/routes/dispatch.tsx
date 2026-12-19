import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Check, ArrowRight } from "lucide-react";
export const Route = createFileRoute("/dispatch")({
  head: () => ({
    meta: [
      { title: "Ranger Dispatch — EcoSentinel" },
      {
        name: "description",
        content: "Explore sample conservation incident protocols and ranger responses.",
      },
      { property: "og:title", content: "Ranger Dispatch — EcoSentinel" },
      {
        property: "og:description",
        content: "From environmental insight to meaningful field intervention.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dispatch,
});
const incidents = [
  {
    id: "INC-2026-091",
    level: "Critical",
    place: "Pichavaram Central Lagoon",
    node: "ES-PIC-01",
    text: "Salinity elevated to 38.4 ppt with water temperature at 36.2°C. Sapling osmotic water uptake is at risk.",
    action: "Trigger channel sluice flushing to dilute the hypersaline pool.",
    time: "12 minutes ago",
  },
  {
    id: "INC-2026-092",
    level: "Warning",
    place: "Sundarbans Sajnekhali Sanctuary",
    node: "ES-SUN-02",
    text: "Water temperature reached 32.8°C. Sediment moisture is dropping to 46%.",
    action: "Dispatch an aerial thermal reconnaissance drone to survey the canopy.",
    time: "34 minutes ago",
  },
  {
    id: "INC-2026-093",
    level: "Warning",
    place: "Andaman Baratang Estuary",
    node: "ES-AND-01",
    text: "Water depth of 2.35 m has been sustained for over 7 hours. Breathing roots may become oxygen-starved.",
    action: "Inspect the tidal embankment culvert for driftwood obstruction.",
    time: "1 hour 15 minutes ago",
  },
  {
    id: "INC-2026-089",
    level: "Offline",
    place: "Gulf of Mannar Krusadai Node",
    node: "ES-GOM-01",
    text: "The node has missed consecutive sample cycles. The last reported battery level was 11%.",
    action: "Schedule battery replacement and inspect the solar power module.",
    time: "2 hours 4 minutes ago",
  },
];
function Dispatch() {
  const [ack, setAck] = useState<string[]>(["INC-2026-093"]);
  return (
    <main className="page-width inner-page">
      <div className="eyebrow">RANGER OPERATIONAL PROTOCOLS</div>
      <h1>Insight becomes action.</h1>
      <p className="page-intro">
        Prioritized incidents. Clear next steps. A stronger connection between the coast and its
        guardians.
      </p>
      <div className="demo-notice">
        Demonstration incident queue · Acknowledgements last only while this page is open. No teams
        or gates are contacted.
      </div>
      <div className="section-heading">
        <h2>Field incident docket</h2>
        <span className="small-text">
          {incidents.length - ack.length} open · {ack.length} acknowledged
        </span>
      </div>
      <div className="incident-list">
        {incidents.map((i) => (
          <article className="incident-card" key={i.id}>
            <div className="incident-top">
              <span className={i.level === "Critical" ? "critical-pill" : "warning-pill"}>
                {i.level}
              </span>
              <span>{i.id}</span>
              <small>{i.time}</small>
            </div>
            <h3>{i.place}</h3>
            <div className="small-text">
              <MapPin size={13} /> {i.node}
            </div>
            <p>{i.text}</p>
            <div className="incident-action">
              <ArrowRight size={16} />
              <span>
                <strong>Recommended action</strong>
                {i.action}
              </span>
            </div>
            <button
              disabled={ack.includes(i.id)}
              className={ack.includes(i.id) ? "acknowledged-button" : "button-primary"}
              onClick={() => setAck((prev) => [...prev, i.id])}
            >
              <Check size={15} />
              {ack.includes(i.id) ? "Acknowledged" : "Acknowledge incident"}
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}
