import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CircleHelp,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Timer,
  Trophy,
} from "lucide-react";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { learningCourses, learningQuestions, type LearningTrack } from "@/data/learning";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/learn")({
  component: LearnPage,
});

const tracks = ["All", ...Array.from(new Set(learningQuestions.map((question) => question.track)))] as const;

type TrackFilter = "All" | LearningTrack;

function LearnPage() {
  const [track, setTrack] = useState<TrackFilter>("All");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);

  useEffect(() => {
    window.scrollTo({ left: 0, top: 0, behavior: "auto" });
  }, []);

  const activeQuestions = useMemo(
    () => learningQuestions.filter((question) => track === "All" || question.track === track),
    [track]
  );
  const question = activeQuestions[questionIndex] ?? activeQuestions[0];
  const accuracy = answeredCount === 0 ? 0 : Math.round((correctCount / answeredCount) * 100);
  const hasSelection = selectedAnswer !== null;
  const isCorrect = selectedAnswer === question.answerIndex;

  function switchTrack(nextTrack: TrackFilter) {
    setTrack(nextTrack);
    resetSession();
  }

  function revealAnswer() {
    if (!hasSelection || isRevealed) return;
    setIsRevealed(true);
    setAnsweredCount((count) => count + 1);
    if (isCorrect) setCorrectCount((count) => count + 1);
  }

  function nextQuestion() {
    const nextIndex = questionIndex + 1;
    setQuestionIndex(nextIndex >= activeQuestions.length ? 0 : nextIndex);
    setSelectedAnswer(null);
    setIsRevealed(false);
  }

  function resetSession() {
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setIsRevealed(false);
    setCorrectCount(0);
    setAnsweredCount(0);
  }

  return (
    <section className="pb-12 pt-16 sm:pb-20 sm:pt-24">
      <SectionHeading
        index="L01"
        label="Open learning library"
        as="h1"
        size="page"
        title={
          <>
            Open <span className="text-accent">library</span>
          </>
        }
        description="A growing, no-gatekeeping curriculum for people building on the web. Read the source material, test your reasoning, and leave with a useful mental model."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-3 sm:mt-14">
        <LearningStat icon={BookOpen} value={`${learningCourses.length} paths`} label="Structured courses" />
        <LearningStat icon={CircleHelp} value={`${learningQuestions.length} prompts`} label="Original practice questions" />
        <LearningStat icon={Sparkles} value="Free" label="Read, think, repeat" />
      </div>

      <section className="mt-14" aria-labelledby="course-library-title">
        <div className="flex flex-col gap-3 border-t border-foreground/20 pt-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Choose a path</p>
            <h2 id="course-library-title" className="mt-3 font-display text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
              Start with the work in front of you.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-soft sm:text-right">
            Each path pairs a concise curriculum with trusted primary documentation—not recycled tutorials.
          </p>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {learningCourses.map((course) => (
            <Card key={course.id} className="group flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
              <CardHeader className="gap-4 p-6 pb-4">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono-tag text-[10px] font-medium tracking-[0.15em] text-accent">PATH {course.index}</span>
                  <span className="rounded-full bg-paper px-2.5 py-1 font-mono-tag text-[9px] font-medium uppercase tracking-[0.1em] text-ink-soft">
                    {course.level}
                  </span>
                </div>
                <CardTitle className="text-2xl leading-[0.98]">{course.title}</CardTitle>
                <CardDescription>{course.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col p-6 pt-2">
                <dl className="grid grid-cols-2 gap-3 border-y border-foreground/10 py-4">
                  <div>
                    <dt className="font-mono-tag text-[9px] uppercase tracking-[0.12em] text-ink-faint">Pace</dt>
                    <dd className="mt-1 font-display text-base font-semibold">{course.duration}</dd>
                  </div>
                  <div>
                    <dt className="font-mono-tag text-[9px] uppercase tracking-[0.12em] text-ink-faint">Lessons</dt>
                    <dd className="mt-1 font-display text-base font-semibold">{course.lessons} sessions</dd>
                  </div>
                </dl>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{course.outcome}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${course.title} modules`}>
                  {course.modules.map((module) => (
                    <li key={module} className="rounded-full border border-foreground/10 px-2.5 py-1 font-mono-tag text-[9px] uppercase tracking-[0.08em] text-ink-soft">
                      {module}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="mt-auto flex-wrap gap-3 p-6 pt-0">
                <a
                  href={course.docsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group/link inline-flex items-center gap-2 rounded-full bg-surface border border-foreground/15 px-4 py-2.5 font-mono-tag text-[10px] font-medium uppercase tracking-[0.1em] text-bone transition-colors hover:bg-accent"
                >
                  Read {course.docsLabel} <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </a>
                <button type="button" onClick={() => switchTrack(course.track)} className="inline-flex items-center gap-1.5 rounded-full px-2 py-2 font-mono-tag text-[10px] uppercase tracking-[0.1em] text-ink-soft transition-colors hover:text-accent">
                  Practice <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16 overflow-hidden rounded-[2rem] bg-surface border border-foreground/15 p-5 text-bone sm:mt-24 sm:p-8 lg:p-10" aria-labelledby="practice-lab-title">
        <div className="flex flex-col gap-8">
          <div className="w-full min-w-0">
            <h2 id="practice-lab-title" className="sr-only">Practice lab</h2>
            <fieldset>
              <legend className="font-mono-tag text-[10px] font-medium uppercase tracking-[0.14em] text-bone/65">Focus area</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {tracks.map((option) => {
                  const active = track === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() => switchTrack(option)}
                      className={cn(
                        "rounded-full border px-3 py-2 font-mono-tag text-[9px] font-medium uppercase tracking-[0.1em] transition-colors",
                        active ? "border-signal bg-signal text-signal-ink" : "border-bone/15 bg-bone/5 text-bone/65 hover:border-bone/40 hover:text-bone"
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <dl className="mt-5 grid grid-cols-3 divide-x divide-bone/15 overflow-hidden rounded-2xl border border-bone/15 bg-bone/5 sm:max-w-md">
              <PracticeStat value={`${questionIndex + 1}/${activeQuestions.length}`} label="Prompt" />
              <PracticeStat value={`${correctCount}`} label="Correct" />
              <PracticeStat value={`${accuracy}%`} label="Accuracy" />
            </dl>

            <div className="mt-6 rounded-2xl border border-bone/15 bg-bone/[0.07] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-bone/10 px-3 py-1.5 font-mono-tag text-[9px] font-medium uppercase tracking-[0.12em] text-signal">{question.track}</span>
                <span className="inline-flex items-center gap-1.5 font-mono-tag text-[9px] uppercase tracking-[0.12em] text-bone/55"><Timer className="h-3.5 w-3.5" /> {question.level}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold leading-[1.05] tracking-[-0.045em] sm:text-3xl">{question.prompt}</h3>

              <fieldset className="mt-6">
                <legend className="sr-only">Answer options</legend>
                <div className="grid gap-3">
                  {question.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isAnswer = question.answerIndex === index;
                    const answerState = isRevealed && (isAnswer ? "correct" : isSelected ? "incorrect" : "default");
                    return (
                      <label
                        key={option}
                        className={cn(
                          "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors",
                          !isRevealed && isSelected && "border-signal bg-signal/10",
                          !isRevealed && !isSelected && "border-bone/15 bg-bone/[0.04] hover:border-bone/45 hover:bg-bone/[0.08]",
                          answerState === "correct" && "border-signal bg-signal text-signal-ink",
                          answerState === "incorrect" && "border-red-300 bg-red-400/15 text-bone",
                          isRevealed && answerState === "default" && "border-bone/10 bg-bone/[0.03] text-bone/55"
                        )}
                      >
                        <input
                          type="radio"
                          name={question.id}
                          value={index}
                          checked={isSelected}
                          disabled={isRevealed}
                          onChange={() => setSelectedAnswer(index)}
                          className="mt-0.5 h-4 w-4 accent-[hsl(var(--signal))]"
                        />
                        <span className="text-sm leading-relaxed sm:text-base">{option}</span>
                        {isRevealed && isAnswer && <CheckCircle2 aria-hidden="true" className="ml-auto h-5 w-5 shrink-0" />}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {!isRevealed ? (
                  <Button type="button" onClick={revealAnswer} disabled={!hasSelection} variant="secondary">
                    Check reasoning <CheckCircle2 className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button type="button" onClick={nextQuestion}>
                    Next question <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
                <button type="button" onClick={resetSession} className="inline-flex items-center gap-2 rounded-full px-3 py-2.5 font-mono-tag text-[10px] font-medium uppercase tracking-[0.1em] text-bone/65 transition-colors hover:text-bone">
                  <RotateCcw className="h-3.5 w-3.5" /> Reset session
                </button>
              </div>

              <div role="status" aria-live="polite" aria-atomic="true" className="mt-5">
                {isRevealed && (
                  <div className={cn("rounded-xl border p-4", isCorrect ? "border-signal/45 bg-signal/10" : "border-bone/15 bg-bone/[0.05]")}>
                    <p className={cn("font-mono-tag text-[10px] font-medium uppercase tracking-[0.13em]", isCorrect ? "text-signal" : "text-bone/70")}>
                      {isCorrect ? "Good call" : "Reframe the decision"}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-bone/80">{question.explanation}</p>
                    <p className="mt-3 border-t border-bone/15 pt-3 font-mono-tag text-[10px] leading-relaxed uppercase tracking-[0.08em] text-bone/60">Takeaway · {question.takeaway}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14 grid gap-5 md:grid-cols-[1.2fr_0.8fr]" aria-labelledby="learning-method-title">
        <Card className="p-6 sm:p-8">
          <p className="eyebrow">The method</p>
          <h2 id="learning-method-title" className="mt-4 font-display text-3xl font-semibold tracking-[-0.055em]">A practical loop for every topic.</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              ["01", "Read primary sources", "Start with the people who maintain the platform or tool."],
              ["02", "Explain the trade-off", "Turn facts into a decision you can defend."],
              ["03", "Build and reflect", "Use the concept in a small project, then revise your model."],
            ].map(([index, title, description]) => (
              <li key={index} className="border-t border-foreground/15 pt-4">
                <span className="font-mono-tag text-[10px] text-accent">{index}</span>
                <h3 className="mt-2 font-display text-lg font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{description}</p>
              </li>
            ))}
          </ol>
        </Card>
        <div className="rounded-2xl bg-accent p-6 text-bone sm:p-8">
          <Trophy className="h-7 w-7" aria-hidden="true" />
          <p className="mt-8 font-mono-tag text-[10px] font-medium uppercase tracking-[0.14em] text-bone/75">Learning promise</p>
          <p className="mt-3 font-display text-3xl font-semibold leading-[0.98] tracking-[-0.055em]">No paywall. No score theater. Just stronger thinking.</p>
          <p className="mt-4 text-sm leading-relaxed text-bone/80">The library will keep growing through field notes, exercises, and the systems built along the way.</p>
        </div>
      </section>
    </section>
  );
}

function LearningStat({ icon: Icon, value, label }: { icon: typeof BookOpen; value: string; label: string }) {
  return (
    <div className="surface-card rounded-2xl p-5">
      <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
      <p className="mt-4 font-display text-2xl font-semibold tracking-[-0.05em]">{value}</p>
      <p className="mt-1 font-mono-tag text-[9px] uppercase tracking-[0.12em] text-ink-faint">{label}</p>
    </div>
  );
}

function PracticeStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="p-3 text-center first:border-l-0">
      <dt className="font-display text-xl font-semibold tracking-[-0.04em] text-signal">{value}</dt>
      <dd className="mt-1 font-mono-tag text-[8px] uppercase tracking-[0.1em] text-bone/55">{label}</dd>
    </div>
  );
}
