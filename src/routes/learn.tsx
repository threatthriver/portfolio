import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/sections/section-heading";
import { learningCourses, learningQuestions, type LearningTrack } from "@/data/learning";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/learn")({
  component: LearnPage,
});

const tracks = ["All", ...Array.from(new Set(learningQuestions.map((q) => q.track)))] as const;
type TrackFilter = "All" | LearningTrack;

function LearnPage() {
  const [track, setTrack] = useState<TrackFilter>("All");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    window.scrollTo({ left: 0, top: 0, behavior: "auto" });
  }, []);

  const activeQuestions = useMemo(
    () => learningQuestions.filter((q) => track === "All" || q.track === track),
    [track]
  );
  const question = activeQuestions[questionIndex] ?? activeQuestions[0];
  const hasSelection = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.answerIndex;

  function switchTrack(nextTrack: TrackFilter) {
    setTrack(nextTrack);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setIsRevealed(false);
  }

  return (
    <section>
      <SectionHeading
        as="h1"
        title="Learn"
        description="Structured reading paths paired with primary documentation and practice prompts."
      />

      <div className="mb-16 sm:mb-24">
        <h2 className="mb-4 text-[16px] font-medium text-[#21201c]">Paths</h2>
        <div className="flex flex-col gap-5 sm:gap-1">
          {learningCourses.map((course) => (
            <a
              key={course.id}
              href={course.docsUrl}
              target="_blank"
              rel="noreferrer"
              className="list-row flex flex-col no-underline"
            >
              <span className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <span className="text-[16px] font-normal leading-[1.5] text-[#21201c]">
                  {course.title}
                </span>
                <span className="shrink-0 text-[13px] text-[#8d8d86] sm:text-[14px]">
                  {course.level} · {course.duration}
                </span>
              </span>
              <span className="text-[16px] font-normal leading-[1.5] text-[#63635e]">
                {course.description}
              </span>
            </a>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="text-[16px] font-medium text-[#21201c]">Practice</h2>
          <div className="flex flex-wrap gap-3 text-[14px]">
            {tracks.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={track === option}
                onClick={() => switchTrack(option)}
                className={cn(
                  "transition-colors",
                  track === option
                    ? "prose-link font-medium text-[#21201c]"
                    : "text-[#63635e] hover:text-[#21201c]"
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-1 text-[14px] text-[#8d8d86]">
          {questionIndex + 1} / {activeQuestions.length} · {question.track}
        </p>
        <h3 className="mb-5 text-[16px] font-medium leading-[1.6] text-[#21201c]">
          {question.prompt}
        </h3>

        <div className="flex flex-col gap-2">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const isAnswer = question.answerIndex === index;
            return (
              <label
                key={option}
                className={cn(
                  "list-row flex cursor-pointer items-start gap-3 text-[15px] leading-[1.5]",
                  !isRevealed && isSelected && "bg-[#f5f4f4] text-[#21201c]",
                  !isRevealed && !isSelected && "text-[#63635e]",
                  isRevealed && isAnswer && "bg-[#f5f4f4] font-medium text-[#21201c]",
                  isRevealed && !isAnswer && "text-[#8d8d86]"
                )}
              >
                <input
                  type="radio"
                  name={question.id}
                  value={index}
                  checked={isSelected}
                  disabled={isRevealed}
                  onChange={() => setSelectedAnswer(index)}
                  className="mt-1 h-4 w-4 accent-[#21201c]"
                />
                <span>{option}</span>
              </label>
            );
          })}
        </div>

        <div className="mt-6 flex items-center gap-4 text-[15px]">
          {!isRevealed ? (
            <button
              type="button"
              disabled={!hasSelection}
              onClick={() => setIsRevealed(true)}
              className="prose-link font-medium disabled:cursor-not-allowed disabled:opacity-40"
            >
              Check answer
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setQuestionIndex((i) => (i + 1 >= activeQuestions.length ? 0 : i + 1));
                setSelectedAnswer(null);
                setIsRevealed(false);
              }}
              className="prose-link font-medium"
            >
              Next question
            </button>
          )}
        </div>

        {isRevealed && (
          <div className="mt-6 border-t border-[#e6e5e0] pt-5 text-[15px] leading-[1.65] text-[#63635e]">
            <p className="font-medium text-[#21201c]">
              {isCorrect ? "Correct." : "Not quite."}
            </p>
            <p className="mt-1">{question.explanation}</p>
            <p className="mt-2 text-[#8d8d86]">{question.takeaway}</p>
          </div>
        )}
      </div>
    </section>
  );
}
