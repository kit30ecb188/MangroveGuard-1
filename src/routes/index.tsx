import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  Droplets,
  Waves,
  Thermometer,
  Sprout,
  Radio,
  Cpu,
  Bell,
  ShieldCheck,
  Leaf,
  ScanLine,
} from "lucide-react";
import cover from "../assets/mangrove.asset.json";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EcoSentinel — Protecting the hidden roots" },
      {
        name: "description",
        content:
          "Discover continuous mangrove monitoring, early warning telemetry, and a smarter approach to coastal conservation.",
      },
      { property: "og:title", content: "EcoSentinel — Protecting the hidden roots" },
      {
        property: "og:description",
        content:
          "Field intelligence for a living coastline. Explore the smart mangrove guardian initiative.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Overview,
});
const stressors = [
  {
    icon: Droplets,
    name: "Salinity spikes",
    text: "When salt levels rise, roots lose their ability to absorb the water they need.",
    limit: "Above 35 ppt",
    scenario: "salinity",
  },
  {
    icon: Waves,
    name: "Prolonged submersion",
    text: "Stagnant water deprives breathing roots of oxygen, quietly weakening the tree.",
    limit: "Over 8 hours",
    scenario: "water",
  },
  {
    icon: Thermometer,
    name: "Thermal stress",
    text: "High water temperatures disrupt the delicate balance of cellular respiration.",
    limit: "Above 34°C",
    scenario: "heat",
  },
  {
    icon: Sprout,
    name: "Dry sediment",
    text: "Cracked, drying soil damages fine root hairs and interrupts nutrient transport.",
    limit: "Below 35% moisture",
    scenario: "dry",
  },
];
function Overview() {
  return (
    <main>
      <section className="hero page-width">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="tiny-line" /> CONSERVATION, CONNECTED
          </div>
          <h1>
            Protecting the
            <br />
            <em>hidden roots.</em>
            <br />
            Preserving our coast.
          </h1>
          <p>
            Healthy mangroves begin beneath the surface. We turn invisible ecosystem stress into
            early insights — so conservation can act before it’s too late.
          </p>
          <div className="hero-actions">
            <Link to="/digital-twin" className="button-primary">
              Explore the digital twin <ArrowUpRight size={17} />
            </Link>
            <Link to="/telemetry" className="text-link">
              View telemetry <ArrowRight size={16} />
            </Link>
          </div>
          <div className="hero-note">
            <ShieldCheck size={15} /> Continuous monitoring. Meaningful intervention.
          </div>
        </div>
        <div className="hero-visual">
          <img
            src={cover.url}
            alt="Sunlight falls over mangrove roots and a quiet coastal waterway"
            fetchPriority="high"
          />
          <div className="photo-label">
            <span className="status-dot" /> THE SUNDARBANS, SOUTH ASIA
          </div>
          <div className="sensor-overlay">
            <div>
              <span className="overlay-icon">
                <Activity size={19} />
              </span>
              <span>
                Listening to the ecosystem<small>Gosaba Delta · ES-SUN-01</small>
              </span>
              <span className="sensor-tag">DEMO</span>
            </div>
            <div className="sensor-values">
              <span>
                <small>Water temperature</small>28.4<span> °C</span>
              </span>
              <span>
                <small>Salinity</small>18.2<span> ppt</span>
              </span>
              <span>
                <small>Health index</small>100<span> %</span>
              </span>
            </div>
            <div className="sensor-bottom">
              <span className="status-dot" /> Optimal environmental conditions <span>↗</span>
            </div>
          </div>
        </div>
      </section>
      <section className="stats-strip page-width">
        <div className="stat-intro">
          <span className="eyebrow">
            SMALL SENSORS.
            <br />
            LASTING IMPACT.
          </span>
        </div>
        <div>
          <strong>
            5 <span>min</span>
          </strong>
          <p>Continuous sample cadence</p>
        </div>
        <div>
          <strong>
            10+ <span>km</span>
          </strong>
          <p>Low-power network range</p>
        </div>
        <div>
          <strong>
            66<span>%</span>
          </strong>
          <p>Potential wave attenuation</p>
        </div>
        <div className="stat-end">
          <Leaf size={28} />
          <span>
            Built for nature.
            <br />
            Designed for resilience.
          </span>
        </div>
      </section>
      <section className="section page-width problem-section">
        <div>
          <div className="eyebrow">01 / THE INVISIBLE CHALLENGE</div>
          <h2>
            By the time leaves tell the story,
            <br />
            <em>the roots have already suffered.</em>
          </h2>
        </div>
        <div className="problem-copy">
          <p>
            Satellite imagery sees the canopy. Manual surveys capture a moment. Neither tells us
            what’s happening beneath the waterline.
          </p>
          <p>
            Sub-surface stress can damage mangrove root systems weeks before visible decline.
            EcoSentinel closes that critical blind spot.
          </p>
          <span className="small-callout">
            <ScanLine size={17} /> See beneath the surface. Act ahead of the damage.
          </span>
        </div>
      </section>
      <section className="section stressor-section">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <div className="eyebrow">02 / ECOSYSTEM STRESSORS</div>
              <h2>Four signals we can’t afford to miss.</h2>
            </div>
            <Link to="/digital-twin" className="text-link">
              Test a scenario <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="stressor-grid">
            {stressors.map((s, i) => (
              <Link
                to="/digital-twin"
                search={{ scenario: s.scenario }}
                className="stressor-card"
                key={s.name}
              >
                <div className="card-top">
                  <span className="icon-tile">
                    <s.icon size={23} />
                  </span>
                  <span className="card-number">0{i + 1}</span>
                </div>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <div className="card-bottom">
                  <span>{s.limit}</span>
                  <ArrowUpRight size={17} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section page-width">
        <div className="section-heading">
          <div>
            <div className="eyebrow">03 / FROM SIGNAL TO ACTION</div>
            <h2>A smarter chain of protection.</h2>
          </div>
          <p className="heading-note">
            From a submerged sensor to a ranger’s next move.
            <br />
            Every connection makes a difference.
          </p>
        </div>
        <div className="pipeline">
          {[
            {
              icon: Activity,
              title: "Sense",
              text: "In-situ pods sample water, soil, temperature, and salinity every five minutes.",
            },
            {
              icon: Radio,
              title: "Transmit",
              text: "Solar-powered LoRaWAN links carry signals through remote coastal forests.",
            },
            {
              icon: Cpu,
              title: "Analyze",
              text: "Correlated tidal patterns reveal stress before it appears in the canopy.",
            },
            {
              icon: Bell,
              title: "Respond",
              text: "Actionable early alerts help rangers prioritize on-the-ground intervention.",
            },
          ].map((s, i) => (
            <div key={s.title}>
              <div className="pipeline-top">
                <s.icon size={24} />
                <span>STEP 0{i + 1}</span>
                {i < 3 && <ArrowRight size={18} />}
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="cta-banner page-width">
        <div>
          <div className="eyebrow">EXPLORE THE SYSTEM</div>
          <h2>Meet your coast’s quiet guardian.</h2>
          <p>Change the conditions. See the response. Discover what early warning looks like.</p>
        </div>
        <Link to="/digital-twin" className="button-light">
          Enter the digital twin <ArrowUpRight size={18} />
        </Link>
      </section>
    </main>
  );
}
