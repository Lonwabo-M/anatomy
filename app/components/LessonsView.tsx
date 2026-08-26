"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Organ } from "../i18n/merge";
import type { OrganId } from "../lib/anatomy-data";
import { lessons, type GradeLevel, type LessonDef } from "../lib/curriculum-data";
import { format, type UiDictionary } from "../i18n/types";
import { OrganArt } from "./OrganArt";

export function LessonsView({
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
  const grades: GradeLevel[] = [10, 11, 12];
  const [activeGrade, setActiveGrade] = useState<GradeLevel>(10);
  const [openLesson, setOpenLesson] = useState<string | null>(null);

  const gradeLessons = lessons.filter((lesson) => lesson.grade === activeGrade);

  return (
    <div className="page-view lessons-view">
      <div className="page-header">
        <h1>{t.sections.lessonsTitle}</h1>
        <p>{t.sections.lessonsDescription}</p>
        <span className="caps-badge">{t.sections.capsAligned}</span>
      </div>

      <div className="grade-tabs">
        {grades.map((grade) => (
          <button
            key={grade}
            type="button"
            className={activeGrade === grade ? "active" : ""}
            onClick={() => {
              setActiveGrade(grade);
              setOpenLesson(null);
            }}
          >
            {format(t.sections.grade, { grade: String(grade) })}
          </button>
        ))}
      </div>

      <div className="lesson-list">
        {gradeLessons.map((lesson) => {
          const isOpen = openLesson === lesson.id;
          return (
            <article
              key={lesson.id}
              className={`lesson-card ${isOpen ? "expanded" : ""}`}
            >
              <button
                type="button"
                className="lesson-card-header"
                onClick={() => setOpenLesson(isOpen ? null : lesson.id)}
                aria-expanded={isOpen}
              >
                <div>
                  <h2>{lesson.title}</h2>
                  <span className="lesson-strand">{lesson.summary.slice(0, 80)}…</span>
                </div>
                <ChevronDown size={20} className={`chevron ${isOpen ? "up" : ""}`} />
              </button>

              {isOpen && <LessonBody lesson={lesson} organById={organById} onSelectOrgan={onSelectOrgan} t={t} />}
            </article>
          );
        })}
      </div>
    </div>
  );
}

function LessonBody({
  lesson,
  organById,
  onSelectOrgan,
  t,
}: {
  lesson: LessonDef;
  organById: Record<OrganId, Organ>;
  onSelectOrgan: (id: OrganId) => void;
  t: UiDictionary;
}) {
  return (
    <div className="lesson-body">
      <p className="lesson-summary">{lesson.summary}</p>

      <h3>{t.sections.objectives}</h3>
      <ul className="lesson-objectives">
        {lesson.objectives.map((obj) => (
          <li key={obj}>{obj}</li>
        ))}
      </ul>

      <h3>{t.sections.keyTerms}</h3>
      <dl className="lesson-terms">
        {lesson.keyTerms.map((kt) => (
          <div key={kt.term}>
            <dt>{kt.term}</dt>
            <dd>{kt.definition}</dd>
          </div>
        ))}
      </dl>

      <h3>{t.sections.relatedOrgans}</h3>
      <div className="lesson-organs">
        {lesson.organIds.map((id) => {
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
  );
}
