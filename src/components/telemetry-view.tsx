import {
  Thermometer,
  Droplets,
  Waves,
  Sprout,
  MapPin,
  Signal,
  Battery,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
const readings = [
  {
    icon: Thermometer,
    name: "Water temperature",
    value: "28.4",
    unit: "°C",
    note: "Ideal: 24–30°C",
  },
  { icon: Droplets, name: "Salinity", value: "18.2", unit: "ppt", note: "Target: 12–25 ppt" },
  { icon: Waves, name: "Water level", value: "1.45", unit: "m", note: "Tidal ebb / flow" },
  { icon: Sprout, name: "Soil moisture", value: "64", unit: "%", note: "Moist sediment" },
];
export function TelemetryView() {
  return (
    <main className="page-width inner-page">
      <div className="eyebrow">FIELD INTELLIGENCE / SENSOR NETWORK</div>
      <h1>Listening beneath the surface.</h1>
      <p className="page-intro">
        Every reading tells a story. A clearer picture of the coast, one sensor at a time.
      </p>
      <div className="demo-notice">
        Demonstration telemetry · Sample readings from the original initiative, not a live sensor
        feed.
      </div>
      <div className="node-heading">
        <div>
          <h2>Gosaba Delta Node</h2>
          <p>
            <MapPin size={14} /> Sundarbans, India / Bangladesh · ES-SUN-01
          </p>
        </div>
        <div className="node-status">
          <span className="healthy-pill">● Normal</span>
          <span>
            <Signal size={15} /> −72 dBm
          </span>
          <span>
            <Battery size={16} /> 96%
          </span>
        </div>
      </div>
      <div className="reading-grid">
        {readings.map((r) => (
          <div className="reading-card" key={r.name}>
            <span className="icon-tile">
              <r.icon size={22} />
            </span>
            <h3>{r.name}</h3>
            <strong>
              {r.value}
              <small> {r.unit}</small>
            </strong>
            <p>{r.note}</p>
          </div>
        ))}
      </div>
      <div className="telemetry-bottom">
        <div className="chart-panel">
          <div className="section-heading">
            <div>
              <h3>24-hour telemetry correlation</h3>
              <p className="small-text">Illustrative tidal cycle and sensor response</p>
            </div>
            <span className="healthy-pill">Sample day</span>
          </div>
          <div className="chart-legend">
            <span>— Water level</span>
            <span>— Temperature</span>
          </div>
          <svg
            className="telemetry-chart"
            viewBox="0 0 700 240"
            role="img"
            aria-label="Illustrative water level and temperature trends across 24 hours"
          >
            <defs>
              <linearGradient id="waterFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.15" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[40, 90, 140, 190].map((y) => (
              <line key={y} x1="20" x2="680" y1={y} y2={y} stroke="var(--border)" />
            ))}
            <path
              d="M20 150 C90 150 90 40 170 40 S260 160 340 160 S440 45 510 45 S610 150 680 150 L680 210 L20 210 Z"
              fill="url(#waterFill)"
            />
            <path
              d="M20 150 C90 150 90 40 170 40 S260 160 340 160 S440 45 510 45 S610 150 680 150"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="3"
            />
            <path
              d="M20 120 C140 130 180 115 250 100 S390 90 450 105 S590 135 680 125"
              fill="none"
              stroke="var(--earth)"
              strokeWidth="2.5"
              strokeDasharray="5 4"
            />
            {["00:00", "06:00", "12:00", "18:00", "24:00"].map((t, i) => (
              <text key={t} x={25 + i * 157} y="232" fill="var(--muted-foreground)" fontSize="12">
                {t}
              </text>
            ))}
          </svg>
        </div>
        <div className="health-panel">
          <Sprout size={28} />
          <div className="eyebrow">MANGROVE HEALTH INDEX</div>
          <strong>
            100<span>%</span>
          </strong>
          <h3>A healthy baseline.</h3>
          <p>All sample parameters are within optimal physiological limits.</p>
          <Link to="/digital-twin" className="text-link">
            Explore changing conditions <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
}
