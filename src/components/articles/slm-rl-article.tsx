import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Github, ScrollText } from "lucide-react";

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
    <article className="min-w-0">
      <Link
        to="/articles"
        className="inline-flex items-center gap-1.5 text-[15px] text-[#63635e] transition-colors hover:text-[#21201c]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Writing
      </Link>

      <header className="mt-8 border-b border-[#e6e5e0] pb-8">
        <p className="text-[14px] text-[#8d8d86]">
          <time dateTime="2026-09-09">September 9, 2026</time> · 9 min read
        </p>
        <h1 className="mt-3 text-[24px] font-medium leading-[1.3] tracking-[-0.02em] text-[#21201c] sm:text-[28px]">
          Teaching small models to reason with reinforcement learning
        </h1>
        <p className="mt-4 text-[16px] leading-[1.65] text-[#63635e]">
          Most RL tooling assumes a cluster and a giant model. slm-rl is built
          for the models you can actually train on a laptop—and it takes
          reasoning, credit assignment, and correctness seriously at that scale.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[15px]">
          <a
            href={PAPER_PATH}
            target="_blank"
            rel="noreferrer"
            className="prose-link inline-flex items-center gap-1.5 font-medium"
          >
            <ScrollText className="h-4 w-4 shrink-0" />
            Read the research paper
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="prose-link inline-flex items-center gap-1.5 text-[#63635e]"
          >
            <Github className="h-4 w-4 shrink-0" />
            View on GitHub
          </a>
        </div>
      </header>

      <dl className="grid grid-cols-2 gap-6 border-b border-[#e6e5e0] py-6 sm:grid-cols-4">
        <ArticleStat label="RL paradigms" value="5" />
        <ArticleStat label="Target models" value="135M–0.5B" />
        <ArticleStat label="Memory floor" value="8 GB" />
        <ArticleStat label="Tests green" value="60/60" />
      </dl>

      <details className="border-b border-[#e6e5e0] py-4">
        <summary className="cursor-pointer select-none text-[14px] font-medium text-[#21201c]">
          On this page
        </summary>
        <nav aria-label="Article navigation" className="mt-3">
          <ol className="grid gap-1.5 sm:grid-cols-2">
            {CONTENTS.map(([id, label], index) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex items-baseline gap-2 text-[14px] text-[#63635e] transition-colors hover:text-[#21201c]"
                >
                  <span className="font-mono-tag text-[12px] text-[#8d8d86]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </details>

      <div className="mt-2">
        <ArticleSection id="problem" title="The problem with small models">
          <p>
            Reinforcement learning is how modern models learn to reason: the
            model writes out its thinking, an automatic checker scores the final
            answer, and the training loop nudges it toward the chains that got
            the answer right. It works well. The trouble is that almost all of
            the tooling for it assumes a cluster of GPUs and a model with
            billions of parameters.
          </p>
          <p>
            <strong>slm-rl</strong> is built for the other end of the spectrum:
            small language models like SmolLM2-135M, Qwen2.5-0.5B, and
            GPT-2—the models an individual can actually train, inspect, and
            iterate on, sometimes on a laptop with 8&nbsp;GB of memory.
          </p>
          <p>
            Small models are not just scaled-down large ones. They have a narrow
            margin for error, they are unusually sensitive to how much you let
            them explore, and they have to share a few gigabytes of memory with
            their optimizer state and any reference model. The framework is
            designed around those constraints instead of fighting them.
          </p>
          <blockquote className="border-l-2 border-[#21201c] pl-4 text-[16px] font-medium leading-[1.6] text-[#21201c]">
            Serious reasoning RL doesn’t have to be a large-scale, large-budget
            activity.
          </blockquote>
        </ArticleSection>

        <ArticleSection id="idea" title="The core idea">
          <p>
            The framework has four commitments. It stays{" "}
            <strong>memory-frugal</strong>, so a full run fits on consumer
            hardware. It stays <strong>numerically stable</strong>, because
            reward variance is brutal at small scale. It stays{" "}
            <strong>modular</strong>, so algorithms, rewards, and environments
            are independent pieces you compose through configuration. And it
            stays <strong>verifiable</strong>, meaning every mathematical
            property it relies on is checked by an automated test.
          </p>
          <p>
            Those last two matter more than they sound. Modularity is what lets
            you pair any reward with any environment and any algorithm without
            rewriting the trainer. Verifiability is what lets you trust the
            memory and stability tricks below, instead of hoping a refactor
            didn’t quietly break them.
          </p>
        </ArticleSection>

        <ArticleSection id="algorithms" title="Five ways to train, one interface">
          <p>
            slm-rl exposes five training paradigms behind a single command-line
            interface. Each fits a different reward shape, and they all share
            the same policy, buffer, and reward abstractions.
          </p>
          <div className="my-6 overflow-x-auto rounded-md border border-[#e6e5e0]">
            <table className="w-full min-w-[420px] border-collapse text-left text-[14px]">
              <thead>
                <tr className="bg-[#f5f4f4] text-[#21201c]">
                  <th className="px-4 py-2.5 font-medium">Algorithm</th>
                  <th className="px-4 py-2.5 font-medium">Memory</th>
                  <th className="px-4 py-2.5 font-medium">Best for</th>
                </tr>
              </thead>
              <tbody className="[&_td]:border-t [&_td]:border-[#e6e5e0] [&_td]:px-4 [&_td]:py-2.5 [&_td]:align-top">
                <tr>
                  <td className="font-medium text-[#21201c]">GRPO</td>
                  <td>Ultra-low</td>
                  <td>Reasoning with verifiable outcomes</td>
                </tr>
                <tr>
                  <td className="font-medium text-[#21201c]">CSAO</td>
                  <td>Low</td>
                  <td>Multi-step arithmetic and proof chains</td>
                </tr>
                <tr>
                  <td className="font-medium text-[#21201c]">DPO</td>
                  <td>Low</td>
                  <td>Direct contrastive preference optimization</td>
                </tr>
                <tr>
                  <td className="font-medium text-[#21201c]">PPO</td>
                  <td>Moderate</td>
                  <td>Continuous reward surfaces</td>
                </tr>
                <tr>
                  <td className="font-medium text-[#21201c]">Self-Play</td>
                  <td>Ultra-low</td>
                  <td>Unsupervised post-training</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            <strong>GRPO</strong> is the default. It samples a group of answers,
            scores them, and ranks each against the group average—so it needs no
            separate value network and stays on a single model.{" "}
            <strong>PPO</strong> is included as the classic actor–critic
            baseline for when rewards are smooth rather than pass/fail. The
            interesting work is in the other three.
          </p>
        </ArticleSection>

        <ArticleSection id="csao" title="Fixing the pivot step">
          <p>
            Here is the failure that motivates the whole framework. A small
            model works through a problem, gets the first two steps right, and
            then fumbles the arithmetic on step three. A normal RL reward looks
            at the wrong final answer and punishes the <em>entire</em>{" "}
            chain—including the two good steps. Do that enough and you train
            away the reasoning habits you wanted to keep.
          </p>
          <p>
            <strong>
              Counterfactual Step-Level Advantage Optimization (CSAO)
            </strong>{" "}
            refuses to do that. It finds the exact pivot step where the
            deduction first went wrong. Everything before the pivot gets
            discounted positive credit; only the pivot step takes the full
            penalty. The coarse, whole-trajectory signal becomes a surgical,
            step-local one, and the good reasoning survives.
          </p>
          <div className="overflow-x-auto rounded-md border border-[#e6e5e0] bg-[#f5f4f4] px-4 py-3 font-mono-tag text-[13px] text-[#21201c]">
            A(step k) = +γᵏ · R<sub>step</sub> for k &lt; pivot &nbsp;·&nbsp;
            A(pivot) = −R<sub>penalty</sub>
          </div>
        </ArticleSection>

        <ArticleSection id="selfplay" title="Learning without a teacher">
          <p>
            The most unusual paradigm removes external supervision entirely. In
            the <strong>Prover–Skeptic</strong> environment, one role defends a
            reasoning chain while an adversarial role hunts it for arithmetic
            fallacies. A verifier arbitrates: the Prover is rewarded for
            defending genuinely valid reasoning against false accusations, and
            the Skeptic is rewarded for catching real errors.
          </p>
          <p>
            Because both roles are played by the same model with swapped
            objectives, the setup stays memory-frugal and produces a training
            signal without any labeled data. There is also a matching contrast
            in how much preference data you need for <strong>DPO</strong>:
            instead of curating a static preference set, the framework ranks the
            model’s own live rollouts and optimizes the preference margin
            directly, keeping the data on-distribution.
          </p>
        </ArticleSection>

        <ArticleSection id="memory" title="Making it fit">
          <p>
            Preference and KL-regularized methods need a frozen reference model
            to compare against. Keeping a second full copy of the weights is
            usually the single biggest memory cost at small scale. slm-rl avoids
            it with a trick specific to LoRA training: to get the reference
            distribution, it temporarily switches off the LoRA adapters on the{" "}
            <em>same</em> weights.
          </p>
          <div className="rounded-md border border-[#e6e5e0] bg-[#f5f4f4] p-4">
            <p className="text-[13px] font-medium text-[#21201c]">
              Zero-overhead reference pass
            </p>
            <p className="mt-1.5 text-[15px] leading-[1.6] text-[#63635e]">
              <code className="break-all rounded bg-[#fdfdfc] px-1.5 py-0.5 font-mono-tag text-[13px] text-[#21201c]">
                with model.disable_adapter():
              </code>{" "}
              recovers the base model exactly, adding zero extra parameters.
              That single decision is what lets preference-based training fit
              inside 8&nbsp;GB of unified memory.
            </p>
          </div>
        </ArticleSection>

        <ArticleSection id="stability" title="Keeping it stable">
          <p>
            Small models move sharply between updates, and that is where
            gradients explode. Two choices tame it. The framework uses the
            low-variance KL estimator, which is exactly zero when the policy
            equals the reference, and it clamps the exponentiated log-ratios to
            a bounded range before they enter the loss—so a large distribution
            shift can’t blow up the update.
          </p>
          <p>
            Exploration is tuned by <strong>reasoning phase</strong> rather than
            held flat. Opening a{" "}
            <code className="rounded bg-[#f5f4f4] px-1.5 py-0.5 font-mono-tag text-[13px] text-[#21201c]">
              &lt;think&gt;
            </code>{" "}
            block gets an entropy bonus to encourage diverse hypotheses; the
            middle stays neutral; and approaching the{" "}
            <code className="rounded bg-[#f5f4f4] px-1.5 py-0.5 font-mono-tag text-[13px] text-[#21201c]">
              &lt;answer&gt;
            </code>{" "}
            gets an entropy penalty to force a sharp, confident collapse.
            Self-correction triggers—the model catching itself and
            re-checking—are explicitly rewarded.
          </p>
        </ArticleSection>

        <ArticleSection id="verification" title="Proving it works">
          <p>
            The part I care about most is that none of this is taken on faith.
            Correctness is a first-class feature, enforced by a full test suite
            across three fronts.
          </p>
          <div className="space-y-4">
            <Pillar title="Mathematical invariants">
              The zero-KL identity, zero-sum GRPO advantages, Bradley–Terry skew
              symmetry, leave-one-out unbiasedness, and DPO gradient
              monotonicity are all asserted directly.
            </Pillar>
            <Pillar title="Adversarial stress">
              Zero-variance reward groups, extreme ragged batches (one token
              beside 128), NaN/Inf gradient guards, and multi-iteration
              memory-stability checks.
            </Pillar>
            <Pillar title="Property-based fuzzing">
              Malformed arithmetic, division by zero, float overflow, and
              corrupted markup thrown at the parsers until they either hold or
              fail loudly.
            </Pillar>
          </div>
          <p>
            Keeping that suite green is the framework’s definition of “working.”
            It’s also what makes the memory and stability tricks above safe to
            rely on.
          </p>
        </ArticleSection>

        <ArticleSection id="takeaway" title="Why this matters">
          <p>
            This isn’t a leaderboard project, and it doesn’t claim a small model
            can match a large one. What it argues is narrower and, to me, more
            useful: the tooling for verifiable-reward reasoning RL can be made
            frugal, stable, modular, and testable at a scale an individual can
            run.
          </p>
          <p>
            The ideas that travel beyond small models are the ones I’d keep:
            step-level counterfactual credit instead of trajectory-level blame,
            a reference pass that costs nothing, and exploration that changes
            with the phase of reasoning. The next steps are richer environments
            beyond arithmetic, stronger step-level rewards, and a proper
            head-to-head comparison of the five paradigms under matched compute.
          </p>

          <div className="rounded-md border border-[#e6e5e0] bg-[#f5f4f4] p-5">
            <p className="text-[14px] font-medium text-[#21201c]">Go deeper</p>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#63635e]">
              The full methodology—objectives, invariants, and the systems
              techniques—is written up in the accompanying research paper. The
              code, tests, and Cognition Studio are open source.
            </p>
            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <a
                href={PAPER_PATH}
                target="_blank"
                rel="noreferrer"
                className="prose-link inline-flex w-fit items-center gap-1.5 text-[15px] font-medium"
              >
                <ScrollText className="h-4 w-4 shrink-0" />
                Read the paper
              </a>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="prose-link inline-flex min-w-0 items-center gap-1.5 break-all text-[15px] text-[#63635e]"
              >
                <Github className="h-4 w-4 shrink-0" />
                <span>github.com/threatthriver/slm-rl</span>
              </a>
            </div>
          </div>
        </ArticleSection>
      </div>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#e6e5e0] pt-6 text-[14px]">
        <span className="text-[#8d8d86]">End of article · slm-rl A01</span>
        <Link
          to="/articles"
          className="prose-link inline-flex items-center gap-1.5"
        >
          More articles
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </footer>
    </article>
  );
}

function ArticleSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 border-b border-[#e6e5e0] py-8 last:border-b-0">
      <h2 className="text-[18px] font-medium leading-[1.4] text-[#21201c]">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[16px] leading-[1.7] text-[#63635e] [&_strong]:font-medium [&_strong]:text-[#21201c]">
        {children}
      </div>
    </section>
  );
}

function Pillar({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-l-2 border-[#e6e5e0] pl-4">
      <h3 className="text-[15px] font-medium text-[#21201c]">{title}</h3>
      <p className="mt-1 text-[15px] leading-[1.6] text-[#63635e]">{children}</p>
    </div>
  );
}

function ArticleStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[13px] text-[#8d8d86]">{label}</dt>
      <dd className="mt-1 text-[18px] font-medium text-[#21201c]">{value}</dd>
    </div>
  );
}
