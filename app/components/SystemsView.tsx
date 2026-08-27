"use client";

import { useState } from "react";
import type { Organ } from "../i18n/merge";
import type { OrganId } from "../lib/anatomy-data";
import { systems, type SystemDef } from "../lib/curriculum-data";
import { format, type UiDictionary } from "../i18n/types";
import { OrganArt } from "./OrganArt";

export function SystemsView({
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
  const [expanded, setExpanded] = useState<SystemDef["id"] | null>(null);

  return (
    <div className="page-view systems-view">
      <div className="page-header">
        <h1>{t.sections.systemsTitle}</h1>
        <p>{t.sections.systemsDescription}</p>
        <span className="caps-badge">{t.sections.capsAligned}</span>
      </div>
      <div className="system-grid">
        {systems.map((system) => {
          const isOpen = expanded === system.id;
          return (
            <article
              key={system.id}
              className={`system-card ${isOpen ? "expanded" : ""}`}
              style={{ "--card-accent": system.accent } as React.CSSProperties}
            >
              <button
                type="button"
                className="system-card-header"
                onClick={() => setExpanded(isOpen ? null : system.id)}
                aria-expanded={isOpen}
              >
                <div className="system-card-glyphs">
                  {system.organIds.slice(0, 3).map((id) => (
                    <span key={id} className="system-organ-thumb">
                      <OrganArt organ={organById[id]} asset="thumb" alt="" size={36} />
                    </span>
                  ))}
                </div>
                <div className="system-card-title">
                  <h2>{system.name}</h2>
                  <span className="grade-tag">{format(t.sections.grade, { grade: String(system.grade) })}</span>
                </div>
              </button>
              <p className="system-card-desc">{system.description}</p>
              <p className="system-card-strand">{system.capsStrand}</p>

              {isOpen && (
                <div className="system-card-body">
                  <h3>{t.sections.keyConcepts}</h3>
                  <ul>
                    {system.keyConcepts.map((concept) => (
                      <li key={concept}>{concept}</li>
                    ))}
                  </ul>
                  <h3>{t.sections.organs}</h3>
                  <div className="system-organ-list">
                    {system.organIds.map((id) => {
                      const organ = organById[id];
                      return (
                        <button
                          key={id}
                          type="button"
                          className="system-organ-pill"
                          onClick={() => onSelectOrgan(id)}
                          style={{ "--item-accent": organ.accent } as React.CSSProperties}
                        >
                          <span className="organ-glyph small">
                            <OrganArt organ={organ} asset="thumb" alt="" size={34} />
                          </span>
                          <span>{organ.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
