"use client";

import { useState } from "react";
import { regions, zones } from "@/content/locations";

/** Interactive plant-network browser: filter regions by zone. */
export function PlantLocations() {
  const [activeZone, setActiveZone] = useState<string | null>(null);

  const visible = activeZone
    ? regions.filter((r) => r.zone === activeZone)
    : regions;

  return (
    <div>
      {/* Zone filter */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by zone">
        <button
          type="button"
          onClick={() => setActiveZone(null)}
          aria-pressed={activeZone === null}
          className={filterClass(activeZone === null)}
        >
          All India
        </button>
        {zones.map((zone) => (
          <button
            key={zone}
            type="button"
            onClick={() => setActiveZone(zone)}
            aria-pressed={activeZone === zone}
            className={filterClass(activeZone === zone)}
          >
            {zone}
          </button>
        ))}
      </div>

      {/* Region grid */}
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((region) => (
          <li
            key={region.name}
            className="rounded-xl border border-border bg-surface p-5"
          >
            <div className="flex items-baseline justify-between">
              <h3 className="font-semibold">{region.name}</h3>
              <span className="text-xs uppercase tracking-wider text-foreground/40">
                {region.zone}
              </span>
            </div>
            {region.plants && region.plants.length > 0 ? (
              <ul className="mt-3 space-y-1">
                {region.plants.map((plant) => (
                  <li
                    key={plant}
                    className="flex items-center gap-2 text-sm text-foreground/70"
                  >
                    <span className="h-1 w-1 rounded-full bg-accent" />
                    {plant}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-foreground/50">
                Plant & delivery coverage in this region.
              </p>
            )}
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm text-foreground/50">
        Showing {visible.length} of {regions.length} regions. Exact plant
        addresses, GST details and local contact numbers are available from our
        team.
      </p>
    </div>
  );
}

function filterClass(active: boolean) {
  return [
    "rounded-full px-4 py-2 text-sm font-medium transition-colors",
    active
      ? "bg-accent text-accent-contrast"
      : "border border-border hover:border-accent hover:text-accent",
  ].join(" ");
}
