"use client";

import { useState } from "react";
import { ChevronDown, Award, AlertTriangle, Lightbulb, FileQuestion } from "lucide-react";
import type { Organ } from "../i18n/merge";
import type { OrganId } from "../lib/anatomy-data";
import { lessons, type GradeLevel, type LessonDef } from "../lib/curriculum-data";
import { format, type UiDictionary } from "../i18n/types";
import { OrganArt } from "./OrganArt";
import { DiagramToggle } from "./Diagrams";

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
                  <span className="lesson-strand">{lesson.summary.slice(0, 100)}…</span>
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

      {/* Learning objectives */}
      <h3>{t.sections.objectives}</h3>
      <ul className="lesson-objectives">
        {lesson.objectives.map((obj) => (
          <li key={obj}>{obj}</li>
        ))}
      </ul>

      {/* Content sections with diagrams */}
      {lesson.sections.map((section, i) => (
        <div key={i} className="lesson-section">
          <h3 className="lesson-section-heading">{section.heading}</h3>
          {section.content.map((paragraph, j) => (
            <p key={j} className="lesson-paragraph">{paragraph}</p>
          ))}
          {section.diagram && (
            <DiagramToggle name={section.diagram} caption={section.diagramCaption} />
          )}
        </div>
      ))}

      {/* Key terms */}
      <h3>{t.sections.keyTerms}</h3>
      <dl className="lesson-terms">
        {lesson.keyTerms.map((kt) => (
          <div key={kt.term}>
            <dt>{kt.term}</dt>
            <dd>{kt.definition}</dd>
          </div>
        ))}
      </dl>

      {/* Exam preparation */}
      <div className="exam-prep-section">
        <h3 className="exam-section-title"><FileQuestion size={18} /> Exam Preparation</h3>
        <div className="exam-questions">
          {lesson.examQuestions.map((q, i) => (
            <ExamQuestion key={i} question={q} />
          ))}
        </div>
      </div>

      {/* Exam tips */}
      {lesson.examTips.length > 0 && (
        <div className="exam-tips-box">
          <h4><Lightbulb size={16} /> Exam Tips</h4>
          <ul>
            {lesson.examTips.map((tip, i) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Common mistakes */}
      {lesson.commonMistakes.length > 0 && (
        <div className="common-mistakes-box">
          <h4><AlertTriangle size={16} /> Common Mistakes to Avoid</h4>
          <ul>
            {lesson.commonMistakes.map((mistake, i) => (
              <li key={i}>{mistake}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Related organs */}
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

function ExamQuestion({ question }: { question: { question: string; marks: number; answer: string; type: string } }) {
  const [showAnswer, setShowAnswer] = useState(false);
  return (
    <div className="exam-question">
      <div className="exam-question-header">
        <span className="exam-question-text">{question.question}</span>
        <span className="exam-marks">[{question.marks} marks]</span>
      </div>
      <button
        type="button"
        className="exam-answer-toggle"
        onClick={() => setShowAnswer(!showAnswer)}
      >
        {showAnswer ? "Hide answer" : "Show answer"}
      </button>
      {showAnswer && <div className="exam-answer"><Award size={14} /> {question.answer}</div>}
    </div>
  );
}
