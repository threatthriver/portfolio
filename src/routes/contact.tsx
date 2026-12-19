import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/sections/section-heading";
import { profile, socials } from "@/data/profile";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  return (
    <section>
      <SectionHeading
        as="h1"
        title="Contact"
        description={`${profile.name}, working out of ${profile.location} on ${profile.org}. Reach out on any of the profiles below.`}
      />

      <div className="flex flex-col gap-5 sm:gap-1">
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            className="list-row flex items-baseline justify-between gap-4 no-underline"
          >
            <span className="text-[16px] font-normal leading-[1.5] text-[#21201c]">
              {social.label}
            </span>
            <span className="truncate text-[14px] text-[#8d8d86]">
              {social.href.replace(/^https?:\/\/(www\.)?/, "")}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
