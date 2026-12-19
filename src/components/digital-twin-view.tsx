import { useState } from "react";
import { Leaf, RotateCcw, Radio, Droplets, Thermometer, Sprout, Waves } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { healthScore, presets, type Conditions } from "@/lib/simulation";
export function DigitalTwinView({ scenario }: { scenario: string }) {
  const [values, setValues] = useState<Conditions>(
    presets[scenario] ?? { temperature: 29, salinity: 18, moisture: 62, depth: 1.45 },
  );
  const score = healthScore(values);
  return (
    <main className="page-width inner-page">
      <div className="eyebrow">HARDWARE PROTOTYPE / INTERACTIVE SIMULATION</div>
      <h1>The digital twin.</h1>
      <p className="page-intro">
        A window into the hidden world of mangrove roots. Adjust the environment and observe the
        response.
      </p>
      <div className="demo-notice">
        Illustrative simulation · No physical sensors or hardware are connected.
      </div>
      <div className="twin-grid">
        <div className="tank-panel">
          <div className="panel-title">
            <h3>Smart Mangrove Guardian</h3>
            <span>
              <Radio size={14} /> ESP32 NODE
            </span>
          </div>
          <div className="tank-scene">
            <div className="tree-canopy">
              <Leaf size={100} strokeWidth={1} />
            </div>
            <div className="tree-trunk" />
            <div className="tree-roots">╱╲╱╲╱╲</div>
            <div className="tank-water" style={{ height: `${25 + values.depth * 12}%` }} />
            <div className="tank-soil" />
            <span className="tank-sensor">
              <Droplets size={16} /> EC sensor
            </span>
          </div>
          <div className="oled">
            <span>ECOSENTINEL · ES-SUN-01</span>
            <div>
              TEMP {values.temperature.toFixed(1)}°C &nbsp; SAL {values.salinity} ppt
            </div>
            <div>
              MOIST {values.moisture}% &nbsp; DEPTH {values.depth.toFixed(2)} m
            </div>
            <strong>{score === 100 ? "✓ ENVIRONMENT HEALTHY" : "! ENVIRONMENTAL STRESS"}</strong>
          </div>
        </div>
        <div className="control-panel">
          <h3>In-situ parameter controls</h3>
          <p>Try a preset or fine-tune each sensor.</p>
          <div className="preset-list">
            {[
              { key: "normal", label: "Healthy baseline" },
              { key: "salinity", label: "Salinity spike" },
              { key: "heat", label: "Thermal stress" },
              { key: "dry", label: "Dry sediment" },
              { key: "water", label: "High water" },
            ].map((p) => (
              <button
                key={p.key}
                onClick={() => {
                  const preset = presets[p.key];
                  if (preset) setValues(preset);
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
          {[
            {
              key: "temperature",
              label: "Water temperature",
              unit: "°C",
              min: 15,
              max: 45,
              step: 0.5,
              icon: Thermometer,
            },
            {
              key: "salinity",
              label: "Salinity",
              unit: "ppt",
              min: 0,
              max: 50,
              step: 1,
              icon: Droplets,
            },
            {
              key: "moisture",
              label: "Soil moisture",
              unit: "%",
              min: 0,
              max: 100,
              step: 1,
              icon: Sprout,
            },
            {
              key: "depth",
              label: "Water depth",
              unit: "m",
              min: 0,
              max: 3,
              step: 0.05,
              icon: Waves,
            },
          ].map((c) => {
            const key = c.key;
            if (key !== "temperature" && key !== "salinity" && key !== "moisture" && key !== "depth") return null;
            return (
              <div className="slider-control" key={key}>
                <label id={`${key}-label`}>
                  <span>
                    <c.icon size={16} />
                    {c.label}
                  </span>
                  <strong>
                    {values[key].toFixed(key === "depth" ? 2 : key === "temperature" ? 1 : 0)}{" "}
                    {c.unit}
                  </strong>
                </label>
                <Slider
                  aria-labelledby={`${key}-label`}
                  min={c.min}
                  max={c.max}
                  step={c.step}
                  value={[values[key]]}
                  onValueChange={(v) => {
                    const n = v[0];
                    if (n !== undefined) setValues((old) => ({ ...old, [key]: n }));
                  }}
                />
              </div>
            );
          })}
          <div className="health-summary">
            <div>
              <span className="eyebrow">MANGROVE HEALTH SCORE</span>
              <strong data-testid="health-score">
                {score}
                <small> / 100</small>
              </strong>
            </div>
            <span className={score === 100 ? "healthy-pill" : "warning-pill"}>
              {score === 100 ? "Healthy" : "Stressed"}
            </span>
          </div>
          <p className="small-text">
            {score === 100
              ? "Environmental parameters are within optimal tolerance limits."
              : "One or more parameters exceed the illustrative tolerance limits. Early intervention is recommended."}
          </p>
          <button
            className="text-link"
            onClick={() => setValues({ temperature: 29, salinity: 18, moisture: 62, depth: 1.45 })}
          >
            <RotateCcw size={14} /> Reset to baseline
          </button>
        </div>
      </div>
    </main>
  );
}
