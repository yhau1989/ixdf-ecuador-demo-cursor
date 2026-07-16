"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Choose your topic",
    description:
      "Enter the subject you want to write about — from AI and startups to leadership and career tips.",
  },
  {
    number: "02",
    title: "Set the parameters",
    description:
      "Select your target audience, tone, writing style, and preferred length to match your brand voice.",
  },
  {
    number: "03",
    title: "Get your post",
    description:
      "Hit generate and watch your polished LinkedIn post appear in real-time. Copy, edit, or save it for later.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-y border-border bg-muted/30 py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            How it works
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Three simple steps to create professional LinkedIn content.
          </p>
        </div>

        <div className="grid gap-12 sm:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#4F46E5] text-sm font-bold text-[#4F46E5]">
                {step.number}
              </div>
              <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
