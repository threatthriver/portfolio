import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  CalendarDays,
  Clock3,
  Cpu,
  Database,
  Download,
  Gauge,
  Receipt,
} from "lucide-react";
import { OXPID_ARTICLE_PATH } from "@/data/articles";

const ASSET_BASE = "/articles/oxpid-1-1b";
const PDF_PATH = `${ASSET_BASE}/oxpid-1.1b-model-article-with-graphs.pdf`;

const CONTENTS = [
  ["experiment", "The experiment"],
  ["model", "The model"],
  ["budget", "Designing around the budget"],
  ["memory", "The hidden memory problem"],
  ["training", "Training the model"],
  ["fine-tuning", "After fine-tuning"],
  ["failures", "Three things that broke"],
  ["cost", "The real cost"],
  ["findings", "What this actually shows"],
  ["lesson", "The bigger lesson"],
] as const;

export function OxpidArticle() {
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
        <span aria-hidden="true" className="absolute -bottom-[0.2em] -right-[0.04em] font-display text-[clamp(9rem,23vw,20rem)] font-semibold leading-none tracking-[-0.1em] text-bone/[0.035]">
          1.1B
        </span>

        <div className="relative max-w-5xl">
          <p className="font-mono-tag text-[9px] font-medium uppercase tracking-[0.18em] text-signal sm:text-[10px]">
            OXPID · Independent research · A01
          </p>
          <h1 className="text-balance mt-7 font-display text-[clamp(3rem,7.2vw,6.8rem)] font-semibold leading-[0.88] tracking-[-0.075em]">
            I trained a 1.1 billion parameter
            <span className="font-serif-accent font-normal italic text-signal"> language model </span>
            for $330.
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-relaxed text-bone/70 sm:text-xl">
            Training a 1.1B parameter decoder-only language model from scratch under a fixed compute budget—and documenting the methods, measurements, failures, and costs.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 font-mono-tag text-[9px] uppercase tracking-[0.12em] text-bone/55 sm:text-[10px]">
            <span className="inline-flex items-center gap-2 text-bone">
              <BookOpenText className="h-3.5 w-3.5 text-signal" /> Aniket Kumar
            </span>
            <time dateTime="2026-09-08" className="inline-flex items-center gap-2">
              <CalendarDays className="h-3.5 w-3.5" /> September 8, 2026
            </time>
            <span className="inline-flex items-center gap-2">
              <Clock3 className="h-3.5 w-3.5" /> 7 min read
            </span>
          </div>

          <a
            href={PDF_PATH}
            download
            className="mt-9 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-signal px-6 font-mono-tag text-[10px] font-semibold uppercase tracking-[0.12em] text-signal-foreground transition-transform hover:-translate-y-0.5"
          >
            <Download className="h-4 w-4" /> Download original PDF
          </a>
        </div>
      </header>

      <dl className="mt-5 grid grid-cols-2 overflow-hidden rounded-[1.75rem] border border-foreground/15 bg-surface/90 shadow-[0_16px_50px_hsl(var(--ink-deep)/0.05)] backdrop-blur-xl lg:grid-cols-4">
        <ArticleStat icon={<Cpu className="h-4 w-4" />} label="Parameters" value="1.123B" />
        <ArticleStat icon={<Database className="h-4 w-4" />} label="Training tokens" value="6.098B" />
        <ArticleStat icon={<Gauge className="h-4 w-4" />} label="Average MFU" value="31.7%" />
        <ArticleStat icon={<Receipt className="h-4 w-4" />} label="Total cost" value="≈ $330" />
      </dl>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start">
        <div className="min-w-0 rounded-[2rem] border border-foreground/15 bg-surface/95 px-5 py-8 shadow-[0_22px_70px_hsl(var(--ink-deep)/0.07)] backdrop-blur-xl sm:px-9 sm:py-11 lg:px-12">
          <ArticleSection id="experiment" title="The experiment">
            <p>
              Building a modern language model usually sounds like something reserved for large AI labs: thousands of GPUs, enormous datasets, and millions of dollars in compute. I tried something different.
            </p>
            <p>
              I trained a <strong>1.1-billion-parameter decoder-only language model from scratch</strong>, using a single cloud machine with four NVIDIA L40S GPUs. The experiment was designed around a simple question: <strong>How far can you actually push language-model training when compute and money are the primary constraints?</strong>
            </p>
            <p>
              The answer became a technical study covering not only the final model, but also the engineering decisions, failures, measurements, and lessons that emerged throughout the experiment.
            </p>
            <blockquote className="rounded-[1.5rem] bg-signal px-5 py-6 font-display text-2xl font-semibold leading-tight tracking-[-0.04em] text-signal-foreground sm:px-7 sm:text-3xl">
              Measure the hardware first. Commit the expensive training hours second.
            </blockquote>
          </ArticleSection>

          <ArticleSection id="model" title="The model">
            <p>
              The final model contains exactly <strong>1,123,157,490 parameters</strong> and uses a 22-layer decoder-only Transformer architecture.
            </p>
            <div className="grid gap-px overflow-hidden rounded-[1.5rem] bg-bone/15 sm:grid-cols-2">
              {[
                ["Layers", "22 Transformer blocks"],
                ["Model width", "1,408 dimensions"],
                ["Attention", "11 heads"],
                ["Vocabulary", "32,768 tokens"],
                ["Context", "2,048 tokens"],
                ["Precision", "bfloat16"],
                ["Optimizer steps", "5,816"],
                ["Total FLOPs", "2.29 × 10¹⁹"],
              ].map(([label, value]) => (
                <div key={label} className="bg-foreground px-5 py-4 text-bone">
                  <p className="font-mono-tag text-[8px] uppercase tracking-[0.14em] text-bone/50">{label}</p>
                  <p className="mt-1.5 font-display text-lg font-semibold tracking-[-0.035em]">{value}</p>
                </div>
              ))}
            </div>
            <p>
              The model was trained on NVIDIA Nemotron-ClimbMix using four NVIDIA L40S 48 GB GPUs on a single <code className="rounded bg-paper px-1.5 py-0.5 font-mono-tag text-[0.85em] text-foreground">g6e.12xlarge</code> instance.
            </p>
          </ArticleSection>

          <ArticleSection id="budget" title="Designing the model around the budget">
            <p>
              The original plan was to train a deeper 24-layer model. Then I measured the hardware. A short 25-step probe showed that actual model FLOPs utilization was lower than the optimistic planning assumption. Instead of assuming 40% utilization and a usable FP8 speedup, the probe measured about 33% utilization with no usable FP8 training path.
            </p>
            <ArticleFigure
              number="01"
              src={`${ASSET_BASE}/figure-1-budget-derived-model-selection.png`}
              alt="Line graph comparing affordable training tokens and tokens per compute-bearing parameter across Transformer depths 20, 22, 24, and 26; both measures decline as depth increases."
              caption="At measured utilization, depth 22 gave about 6.10B affordable tokens and a 10.71 token-to-compute-bearing-parameter ratio; depth 24 became data-starved at 6.59."
              eager
            />
            <p>
              A two-dollar probe changed the model choice before hours of expensive training were committed. The lesson was simple: <strong>measure your actual hardware before committing to a training plan.</strong>
            </p>
          </ArticleSection>

          <ArticleSection id="memory" title="The hidden memory problem">
            <p>
              One of the biggest engineering problems was not the model weights. It was the logits. With a vocabulary of 32,768 tokens, the loss head can create enormous intermediate tensors during training.
            </p>
            <ArticleFigure
              number="02"
              src={`${ASSET_BASE}/figure-2-loss-head-memory-optimization.png`}
              alt="Line graph showing unchunked loss-head memory growing from 7 GB at batch size 8 to 28 GB at batch size 32, while chunked memory stays at 0.88 GB."
              caption="Chunking the loss computation reduced loss-head memory from 28 GB to 0.88 GB at device batch size 32."
            />
            <p>
              The chunked implementation preserved the loss and gradients while making peak loss-head memory effectively independent of batch size at the chosen chunk size.
            </p>
          </ArticleSection>

          <ArticleSection id="training" title="Training the model">
            <p>
              The final pretraining run processed exactly <strong>6,098,518,016 training tokens</strong> across <strong>5,816 steps</strong>. It ran for approximately 834 minutes of training step time, with around 122,000 tokens processed per second and an average model FLOPs utilization of 31.7%. There were zero divergence events, zero non-finite losses, and zero gradient-clipping events.
            </p>
            <ArticleFigure
              number="03"
              src={`${ASSET_BASE}/figure-3-pretraining-loss-trajectory.png`}
              alt="Line graph showing validation bits-per-byte falling sharply from 3.170 at initialization and then monotonically reaching 0.725 at optimizer step 5,816."
              caption="Validation bits-per-byte fell monotonically from 3.170 at initialization to 0.725 at step 5,816."
            />
            <p>
              The model reached a <strong>CORE score of 0.2569</strong>. This is effectively at the GPT-2 reference level rather than a statistically meaningful win; the reported margin is much smaller than the observed run-to-run variation.
            </p>
          </ArticleSection>

          <ArticleSection id="fine-tuning" title="What happened after fine-tuning?">
            <p>
              After pretraining, the model was supervised-fine-tuned using a mixture of SmolTalk, the MMLU auxiliary training split, and GSM8K.
            </p>
            <ArticleFigure
              number="04"
              src={`${ASSET_BASE}/figure-4-post-sft-evaluation.png`}
              alt="Bar chart of post-SFT evaluation scores: ARC-Easy 61.45%, ARC-Challenge 48.46%, MMLU 36.80%, HumanEval 12.80%, and GSM8K 2.81%."
              caption="Post-SFT scores: ARC-Easy 61.45%, ARC-Challenge 48.46%, MMLU 36.80%, HumanEval 12.80% pass@1, and GSM8K 2.81% pass@1."
            />
            <p>
              The model could acquire useful factual and commonsense knowledge, but multi-step mathematical reasoning and code generation remained weak. The paper interprets this as a strong data-volume and data-composition signal at this scale.
            </p>
          </ArticleSection>

          <ArticleSection id="failures" title="Three things that broke">
            <div className="space-y-3">
              <Failure index="01" title="FP8 training failed">
                FP8 appeared to work in isolation, but inside the complete training loop on the L40S GPUs the first optimizer update produced NaNs. bfloat16 trained normally.
              </Failure>
              <Failure index="02" title="Global gradient clipping was unnecessary">
                Under Muon, the relevant normalization makes the update effectively scale-invariant, making traditional global gradient clipping a no-op for the affected matrices.
              </Failure>
              <Failure index="03" title="QK-Clip was redundant">
                Because the architecture already used QK normalization, attention logits were structurally bounded, protecting against the failure mode QK-Clip was designed to address.
              </Failure>
            </div>
            <h3 className="pt-4 font-display text-2xl font-semibold tracking-[-0.045em] text-foreground sm:text-3xl">
              A 1.1B model isn’t the whole story
            </h3>
            <p>
              The architecture itself is not presented as a new invention. The model is a fork of nanochat, and the paper explicitly identifies the inherited components. The original contributions are methodological and engineering-focused: budget-derived model selection, hardware measurement before training, loss-head memory characterization, reproducible negative results, improved attention dispatch, checkpoint-resume safeguards, and detailed cost accounting.
            </p>
          </ArticleSection>

          <ArticleSection id="cost" title="The cost wasn’t what I expected">
            <p>
              The experiment was originally budgeted for <strong>$200</strong>. It ended at approximately <strong>$330</strong>, a 65% overrun. Total wall-clock time was about 31.5 hours at an instance rate of $10.4926 per hour.
            </p>
            <ArticleFigure
              number="05"
              src={`${ASSET_BASE}/figure-5-wall-clock-breakdown.png`}
              alt="Pie chart of 31.5 wall-clock hours: 44% or 13.9 hours for pretraining and 56% or 17.6 hours for evaluation, compilation, data, debugging, SFT, and final evaluation."
              caption="Of 31.5 wall-clock hours, 13.9 hours were pretraining steps and 17.6 hours went to evaluation, compilation, data download, debugging, SFT, and final evaluation."
            />
            <p>
              Three cost-control mechanisms failed: the trainer’s timer excluded some billable work, AWS billing alarms lagged, and an internal spend cap reset after process restarts. The lesson is simple: cloud providers bill wall-clock time, while application-level timers may measure something else.
            </p>
          </ArticleSection>

          <ArticleSection id="findings" title="What this experiment actually shows">
            <p>
              This experiment does not show that a $330 model can replace a frontier AI system. It does not demonstrate a fundamentally new Transformer architecture.
            </p>
            <p>
              What it does demonstrate is more practical: <strong>a single person can conduct a serious billion-parameter language-model training experiment using commodity cloud hardware, provided the experiment is designed carefully around the available compute.</strong>
            </p>
            <p>
              The paper notes that reproducing a GPT-2-scale CORE result in 2019 reportedly required 32 TPUv3 chips for 168 hours, estimated at roughly $43,000 at the time. The comparable CORE level in this experiment cost about $330 on one cloud node.
            </p>
          </ArticleSection>

          <ArticleSection id="lesson" title="The bigger lesson">
            <p>
              The most exciting part of this project isn’t the number <strong>1.1B</strong>. It’s what the number represents.
            </p>
            <p>
              A few years ago, training a billion-parameter model was something that felt inaccessible to an individual researcher. Today, the barrier is still significant, but it is no longer purely institutional.
            </p>
            <p>
              With the right hardware, careful measurement, open-source tooling, and a willingness to investigate failures instead of hiding them, an individual can build, train, evaluate, and document a model at this scale.
            </p>
            <p>
              The next model will have more data, better reasoning data, more efficient training, and hopefully fewer expensive mistakes. But this first experiment gave me something more valuable than a benchmark number: <strong>a complete understanding of what it actually takes to build a 1.1B-parameter language model from the ground up.</strong>
            </p>

            <div className="rounded-[1.5rem] border border-foreground/15 bg-paper/70 p-5 sm:p-7">
              <p className="font-mono-tag text-[8px] font-medium uppercase tracking-[0.15em] text-accent">Source paper</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">
                Aniket Kumar, “Training a 1.1B Parameter Language Model Under a Fixed Budget: Methods, Measurements, and Negative Results.” All graphs are derived from values reported in that paper.
              </p>
              <a
                href={PDF_PATH}
                download
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 font-mono-tag text-[9px] font-medium uppercase tracking-[0.12em] text-bone transition-colors hover:bg-accent"
              >
                <Download className="h-3.5 w-3.5" /> Download the paper
              </a>
            </div>
          </ArticleSection>

          <div className="flex flex-col gap-4 border-t border-foreground/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono-tag text-[9px] uppercase tracking-[0.13em] text-ink-faint">
              End of article · OXPID A01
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
            href={PDF_PATH}
            download
            className="mt-5 flex items-center justify-between gap-3 border-t border-foreground/10 pt-5 font-mono-tag text-[8px] font-medium uppercase tracking-[0.12em] text-ink-soft transition-colors hover:text-accent"
          >
            Original PDF <Download className="h-3.5 w-3.5" />
          </a>
          <span className="sr-only">Current article route: {OXPID_ARTICLE_PATH}</span>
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

function ArticleFigure({
  number,
  src,
  alt,
  caption,
  eager = false,
}: {
  number: string;
  src: string;
  alt: string;
  caption: string;
  eager?: boolean;
}) {
  return (
    <figure className="my-9 overflow-hidden rounded-[1.5rem] border border-foreground/15 bg-white p-2 shadow-[0_14px_45px_hsl(var(--ink-deep)/0.06)] sm:p-4">
      <img
        src={src}
        alt={alt}
        width="1296"
        height="720"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className="h-auto w-full rounded-xl"
      />
      <figcaption className="border-t border-foreground/10 px-2 pb-2 pt-4 text-sm leading-relaxed text-ink-soft sm:px-3">
        <span className="mr-2 font-mono-tag text-[8px] font-semibold uppercase tracking-[0.14em] text-accent">
          Figure {number}
        </span>
        {caption}
      </figcaption>
    </figure>
  );
}

function Failure({ index, title, children }: { index: string; title: string; children: ReactNode }) {
  return (
    <div className="rounded-[1.25rem] border border-foreground/10 bg-paper/60 p-5">
      <div className="flex items-start gap-4">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent font-mono-tag text-[8px] font-semibold text-bone">
          {index}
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
