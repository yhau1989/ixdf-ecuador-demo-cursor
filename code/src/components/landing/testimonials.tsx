"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "VP of Engineering at ScaleUp",
    content:
      "PostPilot AI has completely changed how I create content. I went from spending 45 minutes per post to under 5 minutes. The quality is indistinguishable from my own writing.",
    initials: "SC",
  },
  {
    name: "Marcus Rodriguez",
    role: "Product Designer at Figment",
    content:
      "As a designer, I was skeptical about AI-generated content. But PostPilot captures nuance and personality in a way that feels authentic. My engagement has gone up 3x since I started using it.",
    initials: "MR",
  },
  {
    name: "Aisha Patel",
    role: "Founder & CEO at DataBridge",
    content:
      "I used to dread LinkedIn content creation. Now it's the easiest part of my week. The storytelling style in particular produces posts that consistently go viral for me.",
    initials: "AP",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Loved by professionals
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Join thousands of professionals who use PostPilot AI to grow their personal brand.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4F46E5]/10 text-sm font-semibold text-[#4F46E5]">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
