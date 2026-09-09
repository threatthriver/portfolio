import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  CalendarDays,
  Clock3,
  Cpu,
  FlaskConical,
  Github,
  Layers,
  ScrollText,
  ShieldCheck,
  Target,
} from "lucide-react";
import { SLM_RL_ARTICLE_PATH } from "@/data/articles";

const PAPER_PATH = "/articles/slm-rl/slm-rl-research-paper.html";
const REPO_URL = "https://github.com/threatthriver/slm-rl";

const CONTENTS = [
  ["problem", "The problem with small models"],
  ["idea", "The core idea"],
  ["algorithms", "Five ways to train"],
  ["csao", "Fixing the pivot step"],
  ["selfplay", "Learning without a teacher"],
  ["memory", "Making it fit"],
  ["stability", "Keeping it stable"],
  ["verification", "Proving it works"],
  ["takeaway", "Why this matters"],
] as const;

export function SlmRlArticle() {
  return (
    <article className="pb-16 pt-8 sm:pb-24 sm:pt-12">
      <Link
        to="/articles"
        className="group inline-flex items-center gap-2 rounded-full py-2 font-mono-tag text-[10px] font-medium uppercase tracking-[0.13em] text-ink-soft transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
        Article archive
      </Link>

      <header className="relative mt-5 overflow-hidden rounded-[2.25rem] bg-foreground px-6 py-9 text-bone sm:px-10 sm:py-12 lg:px-14 lg:py-16">
        <span aria-hidden="true" className="absolute -right-28 -top-28 h-80 w-80 rounded-full border-[44px] border-accent/55" />
        <span aria-hidden="true" className="absolute -bottom-32 right-[20%] h-72 w-72 rounded-full bg-signal/10" />
        <span aria-hidden="true" className="absolute -bottom-[0.2em] -right-[0.04em] font-display text-[clamp(6rem,17vw,15rem)] font-semibold leading-none tracking-[-0.08em] text-bone/[0.035]">
          SLM·RL
        </span>

        <div className="relative max-w-5xl">
          <p className="font-mono-tag text-[9px] font-medium uppercase tracking-[0.18em] text-signal sm:text-[10px]">
            slm-rl · Open source · A01
          </p>
          <h1 className="text-balance mt-7 font-display text-[clamp(2.6rem,6.4vw,6rem)] font-semibold leading-[0.9] tracking-[-0.07em]">
            Teaching small models to
            <span className="font-serif-accent font-normal italic text-signal"> reason </span>
            with reinforcement learning.
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-relaxed text-bone/70 sm:text-xl">
            Most RL tooling assumes a cluster and a giant model. slm-rl is built for the models you can actually train on a laptop—and it takes reasoning, credit assignment, and correctness seriously at that scale.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 font-mono-tag text-[9px] uppercase tracking-[0.12em] text-bone/55 sm:text-[10px]">
            <span className="inline-flex items-center gap-2 text-bone">
              <BookOpenText className="h-3.5 w-3.5 text-signal" /> Aniket Kumar
            </span>
            <time dateTime="2026-09-09" className="inline-flex items-center gap-2">
              <CalendarDays className="h-3.5 w-3.5" /> September 9, 2026
            </time>
            <span className="inline-flex items-center gap-2">
              <Clock3 className="h-3.5 w-3.5" /> 9 min read
            </span>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={PAPER_PATH}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-signal px-6 font-mono-tag text-[10px] font-semibold uppercase tracking-[0.12em] text-signal-foreground transition-transform hover:-translate-y-0.5"
            >
              <ScrollText className="h-4 w-4" /> Read the research paper
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-bone/25 px-6 font-mono-tag text-[10px] font-semibold uppercase tracking-[0.12em] text-bone transition-colors hover:bg-bone/10"
            >
              <Github className="h-4 w-4" /> View on GitHub
            </a>
          </div>
        </div>
      </header>

      <dl className="mt-5 grid grid-cols-2 overflow-hidden rounded-[1.75rem] border border-foreground/15 bg-surface/90 shadow-[0_16px_50px_hsl(var(--ink-deep)/0.05)] backdrop-blur-xl lg:grid-cols-4">
        <ArticleStat icon={<Layers className="h-4 w-4" />} label="RL paradigms" value="5" />
        <ArticleStat icon={<Cpu className="h-4 w-4" />} label="Target models" value="135M–0.5B" />
        <ArticleStat icon={<ShieldCheck className="h-4 w-4" />} label="Memory floor" value="8 GB" />
        <ArticleStat icon={<FlaskConical className="h-4 w-4" />} label="Tests green" value="60/60" />
      </dl>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start">
        <div className="min-w-0 rounded-[2rem] border border-foreground/15 bg-surface/95 px-5 py-8 shadow-[0_22px_70px_hsl(var(--ink-deep)/0.07)] backdrop-blur-xl sm:px-9 sm:py-11 lg:px-12">
          <ArticleSection id="problem" title="The problem with small models">
            <p>
              Reinforcement learning is how modern models learn to reason: the model writes out its thinking, an automatic checker scores the final answer, and the training loop nudges it toward the chains that got the answer right. It works well. The trouble is that almost all of the tooling for it assumes a cluster of GPUs and a model with billions of parameters.
            </p>
            <p>
              <strong>slm-rl</strong> is built for the other end of the spectrum: small language models like SmolLM2-135M, Qwen2.5-0.5B, and GPT-2—the models an individual can actually train, inspect, and iterate on, sometimes on a laptop with 8&nbsp;GB of memory.
            </p>
            <p>
              Small models are not just scaled-down large ones. They have a narrow margin for error, they are unusually sensitive to how much you let them explore, and they have to share a few gigabytes of memory with their optimizer state and any reference model. The framework is designed around those constraints instead of fighting them.
            </p>
            <blockquote className="rounded-[1.5rem] bg-signal px-5 py-6 font-display text-2xl font-semibold leading-tight tracking-[-0.04em] text-signal-foreground sm:px-7 sm:text-3xl">
              Serious reasoning RL doesn’t have to be a large-scale, large-budget activity.
            </blockquote>
          </ArticleSection>

          <ArticleSection id="idea" title="The core idea">
            <p>
              The framework has four commitments. It stays <strong>memory-frugal</strong>, so a full run fits on consumer hardware. It stays <strong>numerically stable</strong>, because reward variance is brutal at small scale. It stays <strong>modular</strong>, so algorithms, rewards, and environments are independent pieces you compose through configuration. And it stays <strong>verifiable</strong>, meaning every mathematical property it relies on is checked by an automated test.
            </p>
            <p>
              Those last two matter more than they sound. Modularity is what lets you pair any reward with any environment and any algorithm without rewriting the trainer. Verifiability is what lets you trust the memory and stability tricks below, instead of hoping a refactor didn’t quietly break them.
            </p>
          </ArticleSection>

          <ArticleSection id="algorithms" title="Five ways to train, one interface">
            <p>
              slm-rl exposes five training paradigms behind a single command-line interface. Each fits a different reward shape, and they all share the same policy, buffer, and reward abstractions.
            </p>
            <div className="my-8 overflow-hidden rounded-[1.25rem] border border-foreground/15">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-foreground text-bone">
                    <th className="px-4 py-3 font-mono-tag text-[8px] font-semibold uppercase tracking-[0.12em]">Algorithm</th>
                    <th className="px-4 py-3 font-mono-tag text-[8px] font-semibold uppercase tracking-[0.12em]">Memory</th>
                    <th className="px-4 py-3 font-mono-tag text-[8px] font-semibold uppercase tracking-[0.12em]">Best for</th>
                  </tr>
                </thead>
                <tbody className="[&_td]:border-t [&_td]:border-foreground/10 [&_td]:px-4 [&_td]:py-3 [&_td]:align-top">
                  <tr><td className="font-semibold text-foreground">GRPO</td><td>Ultra-low</td><td>Reasoning with verifiable outcomes</td></tr>
                  <tr><td className="font-semibold text-foreground">CSAO</td><td>Low</td><td>Multi-step arithmetic and proof chains</td></tr>
                  <tr><td className="font-semibold text-foreground">DPO</td><td>Low</td><td>Direct contrastive preference optimization</td></tr>
                  <tr><td className="font-semibold text-foreground">PPO</td><td>Moderate</td><td>Continuous reward surfaces</td></tr>
                  <tr><td className="font-semibold text-foreground">Self-Play</td><td>Ultra-low</td><td>Unsupervised post-training</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              <strong>GRPO</strong> is the default. It samples a group of answers, scores them, and ranks each against the group average—so it needs no separate value network and stays on a single model. <strong>PPO</strong> is included as the classic actor–critic baseline for when rewards are smooth rather than pass/fail. The interesting work is in the other three.
            </p>
          </ArticleSection>

          <ArticleSection id="csao" title="Fixing the pivot step">
            <p>
              Here is the failure that motivates the whole framework. A small model works through a problem, gets the first two steps right, and then fumbles the arithmetic on step three. A normal RL reward looks at the wrong final answer and punishes the <em>entire</em> chain—including the two good steps. Do that enough and you train away the reasoning habits you wanted to keep.
            </p>
            <p>
              <strong>Counterfactual Step-Level Advantage Optimization (CSAO)</strong> refuses to do that. It finds the exact pivot step where the deduction first went wrong. Everything before the pivot gets discounted positive credit; only the pivot step takes the full penalty. The coarse, whole-trajectory signal becomes a surgical, step-local one, and the good reasoning survives.
            </p>
            <div className="rounded-[1.25rem] border border-foreground/10 bg-paper/60 p-5 font-mono-tag text-sm text-foreground">
              A(step k) = +γᵏ · R<sub>step</sub> &nbsp;for k &lt; pivot &nbsp;&nbsp;·&nbsp;&nbsp; A(pivot) = −R<sub>penalty</sub>
            </div>
          </ArticleSection>

          <ArticleSection id="selfplay" title="Learning without a teacher">
            <p>
              The most unusual paradigm removes external supervision entirely. In the <strong>Prover–Skeptic</strong> environment, one role defends a reasoning chain while an adversarial role hunts it for arithmetic fallacies. A verifier arbitrates: the Prover is rewarded for defending genuinely valid reasoning against false accusations, and the Skeptic is rewarded for catching real errors.
            </p>
            <p>
              Because both roles are played by the same model with swapped objectives, the setup stays memory-frugal and produces a training signal without any labeled data. There is also a matching contrast in how much preference data you need for <strong>DPO</strong>: instead of curating a static preference set, the framework ranks the model’s own live rollouts and optimizes the preference margin directly, keeping the data on-distribution.
            </p>
          </ArticleSection>

          <ArticleSection id="memory" title="Making it fit">
            <p>
              Preference and KL-regularized methods need a frozen reference model to compare against. Keeping a second full copy of the weights is usually the single biggest memory cost at small scale. slm-rl avoids it with a trick specific to LoRA training: to get the reference distribution, it temporarily switches off the LoRA adapters on the <em>same</em> weights.
            </p>
            <div className="rounded-[1.25rem] border border-foreground/10 bg-paper/60 p-5">
              <p className="font-mono-tag text-[8px] font-medium uppercase tracking-[0.15em] text-accent">Zero-overhead reference pass</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                <code className="rounded bg-paper px-1.5 py-0.5 font-mono-tag text-[0.85em] text-foreground">with model.disable_adapter():</code> recovers the base model exactly, adding zero extra parameters. That single decision is what lets preference-based training fit inside 8&nbsp;GB of unified memory.
              </p>
            </div>
          </ArticleSection>

          <ArticleSection id="stability" title="Keeping it stable">
            <p>
              Small models move sharply between updates, and that is where gradients explode. Two choices tame it. The framework uses the low-variance KL estimator, which is exactly zero when the policy equals the reference, and it clamps the exponentiated log-ratios to a bounded range before they enter the loss—so a large distribution shift can’t blow up the update.
            </p>
            <p>
              Exploration is tuned by <strong>reasoning phase</strong> rather than held flat. Opening a <code className="rounded bg-paper px-1.5 py-0.5 font-mono-tag text-[0.85em] text-foreground">&lt;think&gt;</code> block gets an entropy bonus to encourage diverse hypotheses; the middle stays neutral; and approaching the <code className="rounded bg-paper px-1.5 py-0.5 font-mono-tag text-[0.85em] text-foreground">&lt;answer&gt;</code> gets an entropy penalty to force a sharp, confident collapse. Self-correction triggers—the model catching itself and re-checking—are explicitly rewarded.
            </p>
          </ArticleSection>

          <ArticleSection id="verification" title="Proving it works">
            <p>
              The part I care about most is that none of this is taken on faith. Correctness is a first-class feature, enforced by a full test suite across three fronts.
            </p>
            <div className="space-y-3">
              <Pillar icon={<Target className="h-4 w-4" />} title="Mathematical invariants">
                The zero-KL identity, zero-sum GRPO advantages, Bradley–Terry skew symmetry, leave-one-out unbiasedness, and DPO gradient monotonicity are all asserted directly.
              </Pillar>
              <Pillar icon={<ShieldCheck className="h-4 w-4" />} title="Adversarial stress">
                Zero-variance reward groups, extreme ragged batches (one token beside 128), NaN/Inf gradient guards, and multi-iteration memory-stability checks.
              </Pillar>
              <Pillar icon={<FlaskConical className="h-4 w-4" />} title="Property-based fuzzing">
                Malformed arithmetic, division by zero, float overflow, and corrupted markup thrown at the parsers until they either hold or fail loudly.
              </Pillar>
            </div>
            <p>
              Keeping that suite green is the framework’s definition of “working.” It’s also what makes the memory and stability tricks above safe to rely on.
            </p>
          </ArticleSection>

          <ArticleSection id="takeaway" title="Why this matters">
            <p>
              This isn’t a leaderboard project, and it doesn’t claim a small model can match a large one. What it argues is narrower and, to me, more useful: the tooling for verifiable-reward reasoning RL can be made frugal, stable, modular, and testable at a scale an individual can run.
            </p>
            <p>
              The ideas that travel beyond small models are the ones I’d keep: step-level counterfactual credit instead of trajectory-level blame, a reference pass that costs nothing, and exploration that changes with the phase of reasoning. The next steps are richer environments beyond arithmetic, stronger step-level rewards, and a proper head-to-head comparison of the five paradigms under matched compute.
            </p>

            <div className="rounded-[1.5rem] border border-foreground/15 bg-paper/70 p-5 sm:p-7">
              <p className="font-mono-tag text-[8px] font-medium uppercase tracking-[0.15em] text-accent">Go deeper</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                The full methodology—objectives, invariants, and the systems techniques—is written up in the accompanying research paper. The code, tests, and Cognition Studio are open source.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={PAPER_PATH}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 font-mono-tag text-[9px] font-medium uppercase tracking-[0.12em] text-bone transition-colors hover:bg-accent"
                >
                  <ScrollText className="h-3.5 w-3.5" /> Read the paper
                </a>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-5 py-3 font-mono-tag text-[9px] font-medium uppercase tracking-[0.12em] text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <Github className="h-3.5 w-3.5" /> github.com/threatthriver/slm-rl
                </a>
              </div>
            </div>
          </ArticleSection>

          <div className="flex flex-col gap-4 border-t border-foreground/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono-tag text-[9px] uppercase tracking-[0.13em] text-ink-faint">
              End of article · slm-rl A01
            </p>
            <Link
              to="/articles"
              className="group inline-flex items-center gap-2 font-mono-tag text-[10px] font-medium uppercase tracking-[0.12em] text-accent"
            >
              More articles <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <aside className="sticky top-28 hidden rounded-[1.5rem] border border-foreground/15 bg-surface/90 p-5 shadow-[0_16px_50px_hsl(var(--ink-deep)/0.05)] backdrop-blur-xl lg:block" aria-label="Article navigation">
          <p className="font-mono-tag text-[9px] font-semibold uppercase tracking-[0.15em] text-foreground">On this page</p>
          <nav className="mt-4">
            <ol className="space-y-1">
              {CONTENTS.map(([id, label], index) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="group flex gap-3 rounded-lg px-2 py-2 text-xs leading-snug text-ink-soft transition-colors hover:bg-accent-tint hover:text-foreground"
                  >
                    <span className="font-mono-tag text-[8px] text-accent">{String(index + 1).padStart(2, "0")}</span>
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <a
            href={PAPER_PATH}
            target="_blank"
            rel="noreferrer"
            className="mt-5 flex items-center justify-between gap-3 border-t border-foreground/10 pt-5 font-mono-tag text-[8px] font-medium uppercase tracking-[0.12em] text-ink-soft transition-colors hover:text-accent"
          >
            Research paper <ScrollText className="h-3.5 w-3.5" />
          </a>
          <span className="sr-only">Current article route: {SLM_RL_ARTICLE_PATH}</span>
        </aside>
      </div>
    </article>
  );
}

function ArticleSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 border-b border-foreground/10 py-10 first:pt-0 last:border-b-0">
      <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[0.98] tracking-[-0.06em] text-foreground">
        {title}
      </h2>
      <div className="mt-5 space-y-5 text-[1.02rem] leading-[1.82] text-ink-soft sm:text-lg [&_strong]:font-semibold [&_strong]:text-foreground">
        {children}
      </div>
    </section>
  );
}

function Pillar({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="rounded-[1.25rem] border border-foreground/10 bg-paper/60 p-5">
      <div className="flex items-start gap-4">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-bone">
          {icon}
        </span>
        <div>
          <h3 className="font-display text-xl font-semibold tracking-[-0.04em] text-foreground">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-base">{children}</p>
        </div>
      </div>
    </div>
  );
}

function ArticleStat({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="border-l border-t border-foreground/10 p-5 first:border-l-0 first:border-t-0 odd:border-l-0 lg:border-t-0 lg:odd:border-l">
      <dt className="flex items-center gap-2 font-mono-tag text-[8px] font-medium uppercase tracking-[0.13em] text-ink-faint">
        <span className="text-accent">{icon}</span> {label}
      </dt>
      <dd className="mt-2 font-display text-2xl font-semibold tracking-[-0.05em] text-foreground sm:text-3xl">{value}</dd>
    </div>
  );
}
