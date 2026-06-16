import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function ContactCta() {
  return (
    <section className="py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.4 }}
        className="border-[1.5px] border-foreground"
      >
        <div className="grid grid-cols-12 gap-6 p-8 md:p-12">
          <div className="col-span-12 md:col-span-2">
            <span className="font-mono-tag text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              § 06
            </span>
          </div>
          <div className="col-span-12 md:col-span-10">
            <h2 className="font-display text-3xl font-black tracking-tight md:text-5xl">
              Let's build
              <br />
              something<span className="italic font-normal">.</span>
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Open to interesting work, OSS collaboration, and conversations
              about AI infrastructure.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className={buttonVariants({ variant: "default", size: "lg" })}
              >
                Get in touch <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`mailto:${profile.email}`}
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                <Mail className="h-4 w-4" /> {profile.email}
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
