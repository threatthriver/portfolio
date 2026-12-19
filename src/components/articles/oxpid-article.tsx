import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";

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
          <time dateTime="2026-09-08">September 8, 2026</time> · 7 min read
        </p>
        <h1 className="mt-3 text-[24px] font-medium leading-[1.3] tracking-[-0.02em] text-[#21201c] sm:text-[28px]">
          I trained a 1.1 billion parameter language model for $330
        </h1>
        <p className="mt-4 text-[16px] leading-[1.65] text-[#63635e]">
          Training a 1.1B parameter decoder-only language model from scratch
          under a fixed compute budget—and documenting the methods,
          measurements, failures, and costs.
        </p>

        <div className="mt-6">
          <a
            href={PDF_PATH}
            download
            className="prose-link inline-flex items-center gap-1.5 text-[15px] font-medium"
          >
            <Download className="h-4 w-4 shrink-0" />
            Download original PDF
          </a>
        </div>
      </header>

      <dl className="grid grid-cols-2 gap-6 border-b border-[#e6e5e0] py-6 sm:grid-cols-4">
        <ArticleStat label="Parameters" value="1.123B" />
        <ArticleStat label="Training tokens" value="6.098B" />
        <ArticleStat label="Average MFU" value="31.7%" />
        <ArticleStat label="Total cost" value="≈ $330" />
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
        <ArticleSection id="experiment" title="The experiment">
          <p>
            Building a modern language model usually sounds like something
            reserved for large AI labs: thousands of GPUs, enormous datasets,
            and millions of dollars in compute. I tried something different.
          </p>
          <p>
            I trained a{" "}
            <strong>1.1-billion-parameter decoder-only language model from scratch</strong>,
            using a single cloud machine with four NVIDIA L40S GPUs. The
            experiment was designed around a simple question:{" "}
            <strong>
              How far can you actually push language-model training when compute
              and money are the primary constraints?
            </strong>
          </p>
          <p>
            The answer became a technical study covering not only the final
            model, but also the engineering decisions, failures, measurements,
            and lessons that emerged throughout the experiment.
          </p>
          <blockquote className="border-l-2 border-[#21201c] pl-4 text-[16px] font-medium leading-[1.6] text-[#21201c]">
            Measure the hardware first. Commit the expensive training hours
            second.
          </blockquote>
        </ArticleSection>

        <ArticleSection id="model" title="The model">
          <p>
            The final model contains exactly{" "}
            <strong>1,123,157,490 parameters</strong> and uses a 22-layer
            decoder-only Transformer architecture.
          </p>
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-md border border-[#e6e5e0] bg-[#e6e5e0] sm:grid-cols-2">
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
              <div key={label} className="bg-[#fdfdfc] px-4 py-3">
                <dt className="text-[12px] text-[#8d8d86]">{label}</dt>
                <dd className="mt-0.5 text-[15px] font-medium text-[#21201c]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <p>
            The model was trained on NVIDIA Nemotron-ClimbMix using four NVIDIA
            L40S 48 GB GPUs on a single{" "}
            <code className="rounded bg-[#f5f4f4] px-1.5 py-0.5 font-mono-tag text-[13px] text-[#21201c]">
              g6e.12xlarge
            </code>{" "}
            instance.
          </p>
        </ArticleSection>

        <ArticleSection id="budget" title="Designing the model around the budget">
          <p>
            The original plan was to train a deeper 24-layer model. Then I
            measured the hardware. A short 25-step probe showed that actual
            model FLOPs utilization was lower than the optimistic planning
            assumption. Instead of assuming 40% utilization and a usable FP8
            speedup, the probe measured about 33% utilization with no usable FP8
            training path.
          </p>
          <ArticleFigure
            number="01"
            src={`${ASSET_BASE}/figure-1-budget-derived-model-selection.png`}
            alt="Line graph comparing affordable training tokens and tokens per compute-bearing parameter across Transformer depths 20, 22, 24, and 26; both measures decline as depth increases."
            caption="At measured utilization, depth 22 gave about 6.10B affordable tokens and a 10.71 token-to-compute-bearing-parameter ratio; depth 24 became data-starved at 6.59."
            eager
          />
          <p>
            A two-dollar probe changed the model choice before hours of
            expensive training were committed. The lesson was simple:{" "}
            <strong>
              measure your actual hardware before committing to a training plan.
            </strong>
          </p>
        </ArticleSection>

        <ArticleSection id="memory" title="The hidden memory problem">
          <p>
            One of the biggest engineering problems was not the model weights.
            It was the logits. With a vocabulary of 32,768 tokens, the loss head
            can create enormous intermediate tensors during training.
          </p>
          <ArticleFigure
            number="02"
            src={`${ASSET_BASE}/figure-2-loss-head-memory-optimization.png`}
            alt="Line graph showing unchunked loss-head memory growing from 7 GB at batch size 8 to 28 GB at batch size 32, while chunked memory stays at 0.88 GB."
            caption="Chunking the loss computation reduced loss-head memory from 28 GB to 0.88 GB at device batch size 32."
          />
          <p>
            The chunked implementation preserved the loss and gradients while
            making peak loss-head memory effectively independent of batch size at
            the chosen chunk size.
          </p>
        </ArticleSection>

        <ArticleSection id="training" title="Training the model">
          <p>
            The final pretraining run processed exactly{" "}
            <strong>6,098,518,016 training tokens</strong> across{" "}
            <strong>5,816 steps</strong>. It ran for approximately 834 minutes
            of training step time, with around 122,000 tokens processed per
            second and an average model FLOPs utilization of 31.7%. There were
            zero divergence events, zero non-finite losses, and zero
            gradient-clipping events.
          </p>
          <ArticleFigure
            number="03"
            src={`${ASSET_BASE}/figure-3-pretraining-loss-trajectory.png`}
            alt="Line graph showing validation bits-per-byte falling sharply from 3.170 at initialization and then monotonically reaching 0.725 at optimizer step 5,816."
            caption="Validation bits-per-byte fell monotonically from 3.170 at initialization to 0.725 at step 5,816."
          />
          <p>
            The model reached a <strong>CORE score of 0.2569</strong>. This is
            effectively at the GPT-2 reference level rather than a statistically
            meaningful win; the reported margin is much smaller than the
            observed run-to-run variation.
          </p>
        </ArticleSection>

        <ArticleSection id="fine-tuning" title="What happened after fine-tuning?">
          <p>
            After pretraining, the model was supervised-fine-tuned using a
            mixture of SmolTalk, the MMLU auxiliary training split, and GSM8K.
          </p>
          <ArticleFigure
            number="04"
            src={`${ASSET_BASE}/figure-4-post-sft-evaluation.png`}
            alt="Bar chart of post-SFT evaluation scores: ARC-Easy 61.45%, ARC-Challenge 48.46%, MMLU 36.80%, HumanEval 12.80%, and GSM8K 2.81%."
            caption="Post-SFT scores: ARC-Easy 61.45%, ARC-Challenge 48.46%, MMLU 36.80%, HumanEval 12.80% pass@1, and GSM8K 2.81% pass@1."
          />
          <p>
            The model could acquire useful factual and commonsense knowledge,
            but multi-step mathematical reasoning and code generation remained
            weak. The paper interprets this as a strong data-volume and
            data-composition signal at this scale.
          </p>
        </ArticleSection>

        <ArticleSection id="failures" title="Three things that broke">
          <div className="space-y-4">
            <Failure index="01" title="FP8 training failed">
              FP8 appeared to work in isolation, but inside the complete
              training loop on the L40S GPUs the first optimizer update produced
              NaNs. bfloat16 trained normally.
            </Failure>
            <Failure index="02" title="Global gradient clipping was unnecessary">
              Under Muon, the relevant normalization makes the update
              effectively scale-invariant, making traditional global gradient
              clipping a no-op for the affected matrices.
            </Failure>
            <Failure index="03" title="QK-Clip was redundant">
              Because the architecture already used QK normalization, attention
              logits were structurally bounded, protecting against the failure
              mode QK-Clip was designed to address.
            </Failure>
          </div>
          <h3 className="pt-2 text-[16px] font-medium text-[#21201c]">
            A 1.1B model isn’t the whole story
          </h3>
          <p>
            The architecture itself is not presented as a new invention. The
            model is a fork of nanochat, and the paper explicitly identifies the
            inherited components. The original contributions are methodological
            and engineering-focused: budget-derived model selection, hardware
            measurement before training, loss-head memory characterization,
            reproducible negative results, improved attention dispatch,
            checkpoint-resume safeguards, and detailed cost accounting.
          </p>
        </ArticleSection>

        <ArticleSection id="cost" title="The cost wasn’t what I expected">
          <p>
            The experiment was originally budgeted for <strong>$200</strong>. It
            ended at approximately <strong>$330</strong>, a 65% overrun. Total
            wall-clock time was about 31.5 hours at an instance rate of $10.4926
            per hour.
          </p>
          <ArticleFigure
            number="05"
            src={`${ASSET_BASE}/figure-5-wall-clock-breakdown.png`}
            alt="Pie chart of 31.5 wall-clock hours: 44% or 13.9 hours for pretraining and 56% or 17.6 hours for evaluation, compilation, data, debugging, SFT, and final evaluation."
            caption="Of 31.5 wall-clock hours, 13.9 hours were pretraining steps and 17.6 hours went to evaluation, compilation, data download, debugging, SFT, and final evaluation."
          />
          <p>
            Three cost-control mechanisms failed: the trainer’s timer excluded
            some billable work, AWS billing alarms lagged, and an internal spend
            cap reset after process restarts. The lesson is simple: cloud
            providers bill wall-clock time, while application-level timers may
            measure something else.
          </p>
        </ArticleSection>

        <ArticleSection id="findings" title="What this experiment actually shows">
          <p>
            This experiment does not show that a $330 model can replace a
            frontier AI system. It does not demonstrate a fundamentally new
            Transformer architecture.
          </p>
          <p>
            What it does demonstrate is more practical:{" "}
            <strong>
              a single person can conduct a serious billion-parameter
              language-model training experiment using commodity cloud hardware,
              provided the experiment is designed carefully around the available
              compute.
            </strong>
          </p>
          <p>
            The paper notes that reproducing a GPT-2-scale CORE result in 2019
            reportedly required 32 TPUv3 chips for 168 hours, estimated at
            roughly $43,000 at the time. The comparable CORE level in this
            experiment cost about $330 on one cloud node.
          </p>
        </ArticleSection>

        <ArticleSection id="lesson" title="The bigger lesson">
          <p>
            The most exciting part of this project isn’t the number{" "}
            <strong>1.1B</strong>. It’s what the number represents.
          </p>
          <p>
            A few years ago, training a billion-parameter model was something
            that felt inaccessible to an individual researcher. Today, the
            barrier is still significant, but it is no longer purely
            institutional.
          </p>
          <p>
            With the right hardware, careful measurement, open-source tooling,
            and a willingness to investigate failures instead of hiding them, an
            individual can build, train, evaluate, and document a model at this
            scale.
          </p>
          <p>
            The next model will have more data, better reasoning data, more
            efficient training, and hopefully fewer expensive mistakes. But this
            first experiment gave me something more valuable than a benchmark
            number:{" "}
            <strong>
              a complete understanding of what it actually takes to build a
              1.1B-parameter language model from the ground up.
            </strong>
          </p>

          <div className="rounded-md border border-[#e6e5e0] bg-[#f5f4f4] p-5">
            <p className="text-[14px] font-medium text-[#21201c]">
              Source paper
            </p>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#63635e]">
              Aniket Kumar, “Training a 1.1B Parameter Language Model Under a
              Fixed Budget: Methods, Measurements, and Negative Results.” All
              graphs are derived from values reported in that paper.
            </p>
            <a
              href={PDF_PATH}
              download
              className="prose-link mt-4 inline-flex items-center gap-1.5 text-[15px] font-medium"
            >
              <Download className="h-4 w-4 shrink-0" />
              Download the paper
            </a>
          </div>
        </ArticleSection>
      </div>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#e6e5e0] pt-6 text-[14px]">
        <span className="text-[#8d8d86]">End of article · OXPID A01</span>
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
    <figure className="my-6 overflow-hidden rounded-md border border-[#e6e5e0] bg-white p-2 sm:p-3">
      <img
        src={src}
        alt={alt}
        width="1296"
        height="720"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className="h-auto w-full"
      />
      <figcaption className="border-t border-[#e6e5e0] px-1 pb-1 pt-3 text-[13px] leading-[1.5] text-[#63635e]">
        <span className="mr-1.5 font-medium text-[#21201c]">
          Figure {number}:
        </span>
        {caption}
      </figcaption>
    </figure>
  );
}

function Failure({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="border-l-2 border-[#e6e5e0] pl-4">
      <h3 className="text-[15px] font-medium text-[#21201c]">
        <span className="mr-2 font-mono-tag text-[13px] text-[#8d8d86]">
          {index}
        </span>
        {title}
      </h3>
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
