import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Mail, MapPin, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/sections/social-links";
import { SectionHeading } from "@/components/sections/section-heading";
import { profile, socials } from "@/data/profile";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

const schema = z.object({
  name: z.string().min(2, "Name is too short"),
  email: z.string().email("Invalid email"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

function ContactPage() {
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
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    try {
      window.location.href = href;
      await new Promise((r) => setTimeout(r, 200));
      toast.success("Opening your mail client…");
      reset();
    } catch {
      toast.error("Something went wrong.");
    }
  };

  return (
    <section className="py-12 md:py-20">
      <SectionHeading
        index="06"
        label="Contact"
        title="Get in touch"
        description="Drop a note about what you're working on — collabs, OSS, or just to say hi."
      />

      <div className="mt-10 grid grid-cols-12 gap-5 sm:mt-12 sm:gap-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="col-span-12 md:col-span-7"
        >
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
            noValidate
          >
            <Field label="Name" index="01" error={errors.name?.message}>
              <input
                {...register("name")}
                className="w-full border-b-[1.5px] border-foreground bg-transparent py-2 font-mono-tag text-sm uppercase tracking-widest outline-none focus:bg-foreground/5"
                placeholder="Your name"
              />
            </Field>
            <Field label="Email" index="02" error={errors.email?.message}>
              <input
                type="email"
                {...register("email")}
                className="w-full border-b-[1.5px] border-foreground bg-transparent py-2 font-mono-tag text-sm uppercase tracking-widest outline-none focus:bg-foreground/5"
                placeholder="you@domain.com"
              />
            </Field>
            <Field label="Message" index="03" error={errors.message?.message}>
              <textarea
                {...register("message")}
                rows={4}
                className="w-full resize-y border-[1.5px] border-foreground bg-transparent p-3 text-sm outline-none focus:bg-foreground/5"
                placeholder="What are you building?"
              />
            </Field>
            <div className="flex flex-col items-stretch gap-4 border-t-[1.5px] border-foreground pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
                Submits via your mail client
              </p>
              <Button
                type="submit"
                disabled={isSubmitting}
                size="lg"
                className="ink-btn"
              >
                {isSubmitting ? "Sending…" : "Send message →"}
              </Button>
            </div>
          </form>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="col-span-12 md:col-span-5"
        >
          <div className="border-[1.5px] border-foreground">
            <div className="flex items-center justify-between border-b-[1.5px] border-foreground p-5">
              <h3 className="font-mono-tag text-[10px] font-medium uppercase tracking-[0.25em]">
                Direct
              </h3>
              <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
                § 06.A
              </span>
            </div>
            <ul className="divide-y-[1.5px] divide-foreground/20">
              <li className="flex items-center justify-between p-5">
                <span className="inline-flex items-center gap-3 font-mono-tag text-xs uppercase tracking-widest">
                  <Mail className="h-4 w-4" /> Email
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="font-mono-tag text-xs uppercase tracking-widest hover:underline"
                >
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center justify-between p-5">
                <span className="inline-flex items-center gap-3 font-mono-tag text-xs uppercase tracking-widest">
                  <MapPin className="h-4 w-4" /> Based
                </span>
                <span className="font-mono-tag text-xs uppercase tracking-widest">
                  {profile.location}
                </span>
              </li>
              <li className="flex items-center justify-between p-5">
                <span className="inline-flex items-center gap-3 font-mono-tag text-xs uppercase tracking-widest">
                  <Building2 className="h-4 w-4" /> Building
                </span>
                <span className="font-mono-tag text-xs uppercase tracking-widest">
                  {profile.org}
                </span>
              </li>
            </ul>
          </div>

          <div className="mt-6 border-[1.5px] border-foreground">
            <div className="flex items-center justify-between border-b-[1.5px] border-foreground p-5">
              <h3 className="font-mono-tag text-[10px] font-medium uppercase tracking-[0.25em]">
                Elsewhere
              </h3>
              <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
                § 06.B
              </span>
            </div>
            <div className="p-5">
              <SocialLinks size="md" links={socials} />
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

function Field({
  label,
  index,
  error,
  children,
}: {
  label: string;
  index: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between">
        <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em]">
          {label}
        </span>
        <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-ink-soft">
          / {index}
        </span>
      </div>
      <div className="mt-1">{children}</div>
      {error && (
        <span className="mt-1 block font-mono-tag text-[10px] uppercase tracking-widest text-red-600">
          ⚠ {error}
        </span>
      )}
    </label>
  );
}
