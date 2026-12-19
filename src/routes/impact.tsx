import { createFileRoute } from "@tanstack/react-router";
import { Leaf, ShieldCheck } from "lucide-react";
export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [
      { title: "Ecosystem Impact — EcoSentinel" },
      {
        name: "description",
        content:
          "Discover the blue carbon and shoreline protection potential of healthy mangroves.",
      },
      { property: "og:title", content: "Ecosystem Impact — EcoSentinel" },
      {
        property: "og:description",
        content: "Preserving roots. Protecting shorelines. Supporting a resilient future.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Impact,
});
function Impact() {
  return (
    <main className="page-width inner-page">
      <div className="eyebrow">ECOLOGICAL & ECONOMIC IMPACT</div>
      <h1>Healthy roots. Lasting resilience.</h1>
      <p className="page-intro">
        Mangroves give more than they take. Protecting them means protecting the communities that
        call the coast home.
      </p>
      <div className="demo-notice">
        Illustrative estimates reproduced from the original initiative, not verified impact
        measurements.
      </div>
      <div className="impact-grid">
        <article className="impact-card">
          <Leaf size={32} />
          <div className="eyebrow">BLUE CARBON PRESERVATION</div>
          <h2>A natural carbon vault.</h2>
          <p>Mangrove soils can store significantly more carbon per hectare than inland forests.</p>
          <div className="impact-big">
            255,000 <span>t CO₂e</span>
          </div>
          <p>Illustrative carbon protected across 250 hectares</p>
          <div className="impact-details">
            <span>
              Carbon offset assumption<strong>$30 / tonne</strong>
            </span>
            <span>
              Potential offset value<strong>$7,650,000</strong>
            </span>
          </div>
        </article>
        <article className="impact-card">
          <ShieldCheck size={32} />
          <div className="eyebrow">SHORELINE PROTECTION</div>
          <h2>A living line of defense.</h2>
          <p>Dense prop roots dissipate incoming wave energy and help buffer our shorelines.</p>
          <div className="impact-big">
            66<span>% attenuation</span>
          </div>
          <p>Illustrative protection from a 100 m mangrove belt</p>
          <div className="impact-details">
            <span>
              Incoming wave height<strong>3.5 m</strong>
            </span>
            <span>
              Residual wave height<strong>1.19 m</strong>
            </span>
          </div>
        </article>
      </div>
      <div className="impact-note">
        <h3>Conservation is an investment in the future.</h3>
        <p>
          Actual outcomes depend on species, habitat, root density, tidal patterns, and local
          conditions. These figures communicate the initiative’s potential, not certified carbon
          credits or guaranteed storm protection.
        </p>
      </div>
    </main>
  );
}
