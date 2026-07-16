"use client";

import { Sparkles, MessageSquare, Clock, Heart } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    description:
      "Enter a topic and get a polished LinkedIn post in seconds. Multiple tones and styles to match your voice.",
  },
  {
    icon: MessageSquare,
    title: "Multiple Writing Styles",
    description:
      "Storytelling, listicles, opinion pieces, how-to guides — choose the format that resonates with your audience.",
  },
  {
    icon: Clock,
    title: "Post History",
    description:
      "Every generated post is automatically saved. Browse, revisit, and reuse your best content anytime.",
  },
  {
    icon: Heart,
    title: "Favorites Collection",
    description:
      "Save your best posts to a dedicated favorites list. Build a library of high-performing content.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Features() {
  return (
    <section className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to create great content
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            PostPilot AI handles the writing so you can focus on building your personal brand.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={item}
              className="group rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#4F46E5]/10 text-[#4F46E5]">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-semibold">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
