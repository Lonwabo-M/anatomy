"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Organ } from "../i18n/merge";
import type { OrganId } from "../lib/anatomy-data";
import { systems, type SystemId } from "../lib/curriculum-data";
import type { UiDictionary } from "../i18n/types";
import { OrganArt } from "./OrganArt";

export function LibraryView({
  organs,
  organById,
  onSelectOrgan,
  t,
}: {
  organs: Organ[];
  organById: Record<OrganId, Organ>;
  onSelectOrgan: (id: OrganId) => void;
  t: UiDictionary;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<SystemId | "all">("all");

  const systemById = useMemo(
    () => Object.fromEntries(systems.map((s) => [s.id, s])),
    [],
  );

  // Map each organ's "system" label (from i18n) to a curriculum SystemId
  const organToSystemId = useMemo(() => {
    const map = {} as Record<OrganId, SystemId>;
    for (const sys of systems) {
      for (const oid of sys.organIds) map[oid] = sys.id;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return organs.filter((organ) => {
      if (filter !== "all" && organToSystemId[organ.id] !== filter) return false;
      if (!q) return true;
      return `${organ.name} ${organ.system}`.toLowerCase().includes(q);
    });
  }, [organs, query, filter, organToSystemId]);

  return (
    <div className="page-view library-view">
      <div className="page-header">
        <h1>{t.sections.libraryTitle}</h1>
        <p>{t.sections.libraryDescription}</p>
      </div>

      <div className="library-controls">
        <label className="search-box wide">
          <Search size={17} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
          />
          {query && (
            <button className="search-clear" onClick={() => setQuery("")} aria-label={t.modal.close}>
              <X size={14} />
            </button>
          )}
        </label>
        <div className="filter-chips">
          <button
            type="button"
            className={filter === "all" ? "active" : ""}
            onClick={() => setFilter("all")}
          >
            {t.sections.allSystems}
          </button>
          {systems.map((sys) => (
            <button
              key={sys.id}
              type="button"
              className={filter === sys.id ? "active" : ""}
              onClick={() => setFilter(sys.id)}
              style={{ "--chip-accent": sys.accent } as React.CSSProperties}
            >
              {sys.name}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="library-empty">{t.sections.noResults}</p>
      ) : (
        <div className="library-grid">
          {filtered.map((organ) => (
            <button
              key={organ.id}
              type="button"
              className="library-card"
              onClick={() => onSelectOrgan(organ.id)}
              style={{ "--item-accent": organ.accent } as React.CSSProperties}
            >
              <span className="library-card-thumb">
                <OrganArt organ={organ} asset="thumb" alt="" size={60} />
              </span>
              <div className="library-card-info">
                <strong>{organ.name}</strong>
                <small>{organ.system}</small>
                <p>{organ.description}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
