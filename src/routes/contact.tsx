import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Building2, Mail, MapPin, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { SectionHeading } from "@/components/sections/section-heading";
import { SocialLinks } from "@/components/sections/social-links";
import { Button } from "@/components/ui/button";
import { profile, socials } from "@/data/profile";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

const schema = z.object({
  name: z.string().min(2, "Enter at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  message: z.string().min(10, "Tell me a little more — at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

const INPUT_CLASS =
  "w-full rounded-2xl border border-foreground/15 bg-paper/60 px-4 py-3.5 text-base text-foreground outline-none transition placeholder:text-ink-faint focus:border-accent focus:bg-surface focus:ring-4 focus:ring-accent/10";

function ContactPage() {
  const reduceMotion = useReducedMotion();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (values: FormValues) => {
    const subject = `${values.name} — portfolio`;
    const body = `${values.message}\n\nFrom: ${values.email}`;
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    try {
      window.location.href = href;
      await new Promise<void>((resolve) => window.setTimeout(resolve, 200));
      toast.success("Opening your email app…");
      reset();
    } catch {
      toast.error(`Could not open your email app. Write to ${profile.email}.`);
    }
  };

  return (
    <section className="pb-12 pt-16 sm:pb-20 sm:pt-24">
      <SectionHeading
        index="C01"
        label="Open channel"
        as="h1"
        size="page"
        title={
          <>
            Let’s make contact<span className="font-serif-accent font-normal italic text-accent">.</span>
          </>
        }
        description="Have a project, open-source idea, or difficult system to think through? Send the context and I’ll take a look."
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-12 sm:mt-14">
        <motion.aside
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[2rem] bg-foreground p-6 text-bone sm:p-8 lg:col-span-5"
        >
          <span aria-hidden className="absolute -right-20 -top-20 h-56 w-56 rounded-full border-[34px] border-accent" />
          <div className="relative flex h-full min-h-[34rem] flex-col">
            <div>
              <span className="grid h-12 w-12 place-items-center rounded-full bg-signal text-signal-foreground">
                <Send className="h-5 w-5" />
              </span>
              <h2 className="mt-7 font-display text-4xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-5xl">
                The best work starts with a clear
                <span className="font-serif-accent font-normal italic text-signal"> brief.</span>
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-bone/60">{profile.shortBio}</p>
            </div>

            <dl className="mt-10 space-y-3 border-t border-bone/15 pt-6">
              <ContactDetail icon={<Mail className="h-4 w-4" />} label="Email">
                <a href={`mailto:${profile.email}`} className="break-all transition-colors hover:text-signal">
                  {profile.email}
                </a>
              </ContactDetail>
              <ContactDetail icon={<MapPin className="h-4 w-4" />} label="Based in">
                {profile.location}
              </ContactDetail>
              <ContactDetail icon={<Building2 className="h-4 w-4" />} label="Building">
                {profile.org}
              </ContactDetail>
            </dl>

            <div className="mt-auto pt-10">
              <p className="font-mono-tag text-[9px] uppercase tracking-[0.14em] text-bone/65">Elsewhere</p>
              <SocialLinks tone="dark" size="sm" links={socials} className="mt-3" />
            </div>
          </div>
        </motion.aside>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card rounded-[2rem] p-6 sm:p-8 lg:col-span-7 lg:p-10"
        >
          <div className="flex items-start justify-between gap-5 border-b border-foreground/15 pb-6">
            <div>
              <p className="font-mono-tag text-[9px] uppercase tracking-[0.14em] text-accent">Message composer</p>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.045em] sm:text-3xl">What are you working on?</h2>
            </div>
            <ArrowUpRight className="hidden h-5 w-5 text-accent sm:block" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-7 space-y-6" noValidate aria-label="Contact Aniket">
            <Field id="contact-name" label="Your name" index="01" error={errors.name?.message}>
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                {...register("name")}
                className={INPUT_CLASS}
                placeholder="How should I address you?"
              />
            </Field>

            <Field id="contact-email" label="Email address" index="02" error={errors.email?.message}>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                inputMode="email"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                {...register("email")}
                className={INPUT_CLASS}
                placeholder="you@domain.com"
              />
            </Field>

            <Field id="contact-message" label="Project context" index="03" error={errors.message?.message}>
              <textarea
                id="contact-message"
                rows={7}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"}
                {...register("message")}
                className={`${INPUT_CLASS} min-h-40 resize-y`}
                placeholder="The problem, ambition, constraints, timeline…"
              />
              {!errors.message && (
                <p id="contact-message-hint" className="mt-2 text-xs leading-relaxed text-ink-faint">
                  A little context makes for a much better first reply.
                </p>
              )}
            </Field>

            <div className="flex flex-col gap-4 border-t border-foreground/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xs font-mono-tag text-[9px] uppercase leading-relaxed tracking-[0.11em] text-ink-faint">
                This opens your email app with the message pre-filled.
              </p>
              <Button type="submit" disabled={isSubmitting} size="lg" className="shrink-0">
                {isSubmitting ? "Opening email app…" : "Open in email app"}
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function ContactDetail({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[auto_1fr] gap-3 rounded-2xl bg-bone/5 p-4">
      <span className="mt-0.5 text-signal">{icon}</span>
      <div className="min-w-0">
        <dt className="font-mono-tag text-[8px] uppercase tracking-[0.12em] text-bone/65">{label}</dt>
        <dd className="mt-1 text-sm text-bone/80">{children}</dd>
      </div>
    </div>
  );
}

function Field({ id, label, index, error, children }: { id: string; label: string; index: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <div className="mb-2.5 flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-mono-tag text-[10px] font-medium uppercase tracking-[0.12em]">
          {label}
        </label>
        <span className="font-mono-tag text-[9px] uppercase tracking-[0.12em] text-ink-faint">{index}</span>
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 font-mono-tag text-[10px] leading-relaxed text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
