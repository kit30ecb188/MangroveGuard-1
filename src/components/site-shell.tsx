import { Link } from "@tanstack/react-router";
import { Leaf, ArrowUpRight, Radio, Menu, X } from "lucide-react";
import { useState } from "react";
const links = [
  { to: "/", label: "Overview" },
  { to: "/telemetry", label: "Live telemetry" },
  { to: "/digital-twin", label: "Digital twin" },
  { to: "/impact", label: "Ecosystem impact" },
  { to: "/dispatch", label: "Ranger dispatch" },
] as const;
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand">
          <span className="brand-icon">
            <Leaf size={23} />
          </span>
          <span>
            EcoSentinel<span className="brand-sub">SMART MANGROVE GUARDIAN</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className={open ? "main-nav is-open" : "main-nav"}>
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "nav-link active" }}
              className="nav-link"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="header-status">
          <span className="status-dot" /> Network online
        </div>
        <button
          className="mobile-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      <div className="briefing-bar">
        <span>
          <Radio size={13} /> FIELD INTELLIGENCE, FOR A LIVING COASTLINE
        </span>
        <span>
          LoRaWAN 868 MHz <i /> Demonstration network
        </span>
      </div>
    </>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="brand">
        <Leaf size={20} /> EcoSentinel
      </div>
      <span>Technology rooted in conservation.</span>
      <a href="https://incandescent-peony-793ff4.netlify.app" target="_blank" rel="noreferrer">
        Original initiative <ArrowUpRight size={14} />
      </a>
    </footer>
  );
}
