import type { GenerateOptions } from "@/types";

const POSTS_DB: Record<string, string[]> = {
  "remote work": [
    `After 4 years of leading remote teams, here's what I've learned:\n\n1. Trust > Surveillance. Stop tracking hours. Start tracking outcomes.\n2. Async-first communication is a superpower. Not everything needs a meeting.\n3. Documentation becomes your best employee. If it's not written down, it doesn't exist.\n4. Time zones are a feature, not a bug. Your product gets built while you sleep.\n5. Loneliness is real. Invest in virtual watercooler moments.\n\nThe companies winning the talent war aren't the ones with the fanciest offices.\n\nThey're the ones that figured out how to build culture through screens.\n\nRemote work isn't the future. It's the present.\n\nAnd most companies are still catching up.\n\nWhat's your biggest lesson from working remotely?`,
    `Hot take: The "return to office" movement isn't about productivity.\n\nIt's about control.\n\nI've managed teams both in-office and remote. The remote team shipped 40% more features with half the meetings.\n\nHere's what actually matters:\n- Clear goals and expectations\n- The right async tools\n- Regular 1:1s that focus on growth\n- Trusting adults to do their job\n\nThe data is clear. Remote workers are more productive, more satisfied, and stay longer.\n\nStop fighting the future.\n\nStart building for it.`,
  ],
  react: [
    `I refactored a 2,000-line React component last week.\n\nHere's the process I followed:\n\n1. Identified the core responsibility. One component was doing rendering, data fetching, validation, and state management all at once.\n2. Extracted custom hooks for each concern.\n3. Split UI into smaller, composable pieces.\n4. Added proper TypeScript types everywhere.\n5. Wrote tests for each isolated piece.\n\nResult:\n- 12 focused files instead of 1 monolith\n- Each file under 150 lines\n- Test coverage went from 20% to 89%\n- Bug reports for that feature dropped to zero\n\nThe best code you'll ever write is the code you break apart.\n\nDon't be afraid to refactor. Your future self will thank you.`,
    `Stop using useEffect for everything.\n\nSeriously.\n\n90% of the useEffect calls I see in code reviews shouldn't exist.\n\nUse useMemo for derived state.\nUse event handlers for user interactions.\nUse React Query or SWR for data fetching.\nUse refs for DOM manipulation.\n\nuseEffect is for synchronizing with external systems. That's it.\n\nYour React app will be faster, simpler, and easier to debug.\n\nWhat's the worst useEffect you've ever seen?`,
  ],
  "next.js": [
    `Next.js changed how I think about web development.\n\nBefore: Build a React SPA, add routing, figure out SSR, set up API routes, configure build tools.\n\nAfter: npx create-next-app\n\nBut here's what most tutorials won't tell you:\n\n1. Server Components aren't just about performance. They fundamentally change how you architect applications.\n2. The App Router is worth the learning curve. Layouts, loading states, and error boundaries built in.\n3. Server Actions eliminate 80% of your API boilerplate.\n4. Streaming makes your app feel instant even on slow connections.\n\nThe framework isn't perfect. But it's the closest thing we have to a complete solution.\n\nStop fighting your tools. Start leveraging them.`,
  ],
  ux: [
    `The best UX advice I ever received:\n\n"Don't make the user think."\n\nSounds simple. It's incredibly hard.\n\nHere's how I apply it daily:\n\n- Labels over icons. Users shouldn't guess.\n- Default values that make sense. Reduce decisions.\n- Progressive disclosure. Show what matters now.\n- Consistent patterns. Same action, same place, always.\n- Error prevention over error messages.\n\nGreat UX isn't about beautiful animations or clever interactions.\n\nIt's about removing friction until the product becomes invisible.\n\nThe best interface is the one you don't notice.`,
    `I ran a usability test last week and watched 5 users struggle with our "intuitive" navigation.\n\nHumbling.\n\nHere's what I learned:\n\n1. What's obvious to you is invisible to users\n2. Pretty ≠ usable\n3. Users don't read. They scan.\n4. Every extra click is a chance to lose someone\n5. Real user feedback beats 100 team opinions\n\nWe redesigned the flow in 2 days.\n\nTask completion went from 45% to 92%.\n\nStop designing for yourself. Start designing for your users.`,
  ],
  "artificial intelligence": [
    `AI won't replace developers.\n\nDevelopers who use AI will replace developers who don't.\n\nHere's how I use AI tools every day:\n\n- Code generation for boilerplate (saves 2+ hours daily)\n- Debugging complex issues (rubber duck on steroids)\n- Writing tests (the part nobody likes doing)\n- Documentation (first drafts in minutes)\n- Code reviews (catches patterns I miss)\n\nBut here's the key: AI is a copilot, not an autopilot.\n\nYou still need to:\n- Understand the architecture\n- Make design decisions\n- Review and validate output\n- Think about edge cases\n\nThe developers thriving right now aren't the ones who fear AI.\n\nThey're the ones who learned to work with it.`,
    `I built a full MVP in 3 days using AI-assisted development.\n\nNot a toy project. A real product that users are paying for.\n\nHere's my workflow:\n\n1. Define the architecture and data models myself\n2. Use AI to generate the boilerplate and CRUD operations\n3. Write the complex business logic myself\n4. Use AI to write comprehensive tests\n5. Review everything line by line\n\nThe result: 60% less time, same quality.\n\nThe secret? Knowing when to use AI and when to think.\n\nAI amplifies your skills. It doesn't replace them.`,
  ],
  "career growth": [
    `I went from junior developer to tech lead in 3 years.\n\nNo shortcuts. No connections. No CS degree.\n\nHere's exactly what I did:\n\n1. Shipped code every single day for 18 months\n2. Read one technical book per month\n3. Contributed to open source projects I actually used\n4. Wrote blog posts explaining what I learned\n5. Said "yes" to every opportunity that scared me\n6. Found a mentor who was 2 levels above me\n7. Focused on solving business problems, not just coding\n\nThe biggest unlock? Understanding that technical skills get you hired, but communication skills get you promoted.\n\nLearn to explain complex things simply.\n\nThat's the real superpower.`,
  ],
  productivity: [
    `I deleted Slack from my phone and my productivity doubled.\n\nHere's what else I changed:\n\n- 2-hour deep work blocks with zero notifications\n- One "meeting day" per week (Tuesday). Rest are focus days.\n- Written updates instead of status meetings\n- "Maker's schedule" — 4-hour coding blocks, not 1-hour slices\n- Saying "no" to 80% of requests\n\nThe result:\n- Shipping features in days, not weeks\n- Better code quality (fewer context switches = fewer bugs)\n- Actually enjoying my work again\n\nProductivity isn't about doing more.\n\nIt's about doing less, better.\n\nWhat's one change that transformed your productivity?`,
  ],
  leadership: [
    `The worst managers I've had all shared one trait:\n\nThey confused authority with leadership.\n\nThe best managers? They did these things:\n\n1. Shielded the team from political noise\n2. Gave credit publicly, gave feedback privately\n3. Made decisions when needed, delegated when possible\n4. Wrote clear documentation instead of hoarding knowledge\n5. Celebrated failures that taught lessons\n6. Hired people smarter than themselves\n\nLeadership isn't about having all the answers.\n\nIt's about creating an environment where the best answers can emerge.\n\nThe team that feels safe is the team that takes risks.\n\nAnd the team that takes risks is the team that wins.`,
  ],
  startups: [
    `I've been part of 3 startups. 2 failed. Here's what I wish I knew:\n\n1. Ship fast, iterate faster. Perfection is the enemy of traction.\n2. Talk to 50 users before writing one line of code.\n3. Your tech stack matters way less than you think.\n4. Hire slow. Fire fast. Culture is everything.\n5. Revenue on day 1. Not "we'll monetize later."\n6. The best marketing is a product people can't stop talking about.\n\nThe startup that succeeded? We broke every "best practice."\n\nWe used a boring tech stack. We launched with bugs. We talked to users every single day.\n\nThe difference wasn't the idea.\n\nIt was the speed of learning.\n\nMove fast. Learn faster.`,
  ],
  "open source": [
    `Contributing to open source changed my career.\n\nNot because of the code. Because of the people.\n\nHere's how to start (even if you're a beginner):\n\n1. Pick a project you actually use daily\n2. Start with documentation fixes (typos count!)\n3. Look for "good first issue" labels\n4. Read the contribution guide. Seriously.\n5. Be patient with maintainers. They're volunteers.\n6. Don't try to rewrite the whole project\n\nMy first PR was a one-line typo fix.\n\nThat led to a conversation with the maintainer.\n\nThat led to a mentorship.\n\nThat led to my current job.\n\nYou never know which small action will change your trajectory.\n\nStart small. Stay consistent. The compound effect is real.`,
  ],
};

const FALLBACK_POSTS = [
  `Here's something I've been thinking about lately:\n\nThe best professionals aren't the ones with the most skills.\n\nThey're the ones who know which skills matter right now.\n\nIn a world where technology changes every 6 months, adaptability beats expertise every time.\n\nStop trying to learn everything.\n\nStart getting really good at learning fast.\n\nThat's the only skill that never goes out of date.`,
  `I spent 10 years chasing "best practices."\n\nThen I realized something:\n\nBest practices are just someone else's solution to someone else's problem.\n\nThey're a starting point, not a destination.\n\nThe best engineers I know:\n- Understand the WHY behind practices\n- Know when to break the rules\n- Optimize for their specific context\n- Question everything, including their own assumptions\n\nDon't blindly follow. Deeply understand.\n\nThen decide.`,
  `3 things I wish someone told me on day 1 of my career:\n\n1. Nobody knows what they're doing. Everyone is figuring it out. The confident ones are just better at hiding their uncertainty.\n\n2. Your network is your net worth. Not in a LinkedIn-bro way. In a "the right conversation changes everything" way.\n\n3. Health > Hustle. The best career move I ever made was starting to sleep 8 hours.\n\nYour career is a marathon, not a sprint.\n\nPace yourself accordingly.`,
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function adjustForTone(content: string, tone: string): string {
  if (tone === "casual") {
    return content
      .replace(/Here's/g, "Here's the thing —")
      .replace(/\n\n/g, "\n\n💡 ")
      .replace(/Result:/g, "The result?");
  }
  return content;
}

function adjustForLength(content: string, length: string): string {
  if (length === "short") {
    const lines = content.split("\n\n");
    return lines.slice(0, Math.min(4, lines.length)).join("\n\n");
  }
  if (length === "long") {
    return (
      content +
      "\n\n---\n\nIf you found this valuable, share it with someone who needs to hear it today.\n\nFollow me for more insights on this topic.\n\nDrop a 🔥 if you agree."
    );
  }
  return content;
}

export function generateMockPost(options: GenerateOptions): string {
  const topicKey = options.topic.toLowerCase().trim();

  let matchedPosts: string[] | undefined;
  for (const [key, posts] of Object.entries(POSTS_DB)) {
    if (topicKey.includes(key) || key.includes(topicKey)) {
      matchedPosts = posts;
      break;
    }
  }

  let post = matchedPosts ? pickRandom(matchedPosts) : pickRandom(FALLBACK_POSTS);

  post = adjustForTone(post, options.tone);
  post = adjustForLength(post, options.length);

  return post;
}

export function modifyPost(
  content: string,
  action: string
): string {
  switch (action) {
    case "expand": {
      return (
        content +
        "\n\nLet me elaborate on this further.\n\nThe key insight here is that consistency beats intensity every single time. Small, deliberate actions compound into extraordinary results.\n\nThink about it: 1% improvement daily leads to 37x growth in a year.\n\nThe question isn't whether you can do it.\n\nThe question is whether you're willing to start."
      );
    }
    case "shorten": {
      const paragraphs = content.split("\n\n");
      return paragraphs.slice(0, Math.ceil(paragraphs.length * 0.5)).join("\n\n");
    }
    case "more-professional": {
      return content
        .replace(/Here's the thing —/g, "Allow me to share a key insight:")
        .replace(/Hot take:/g, "A perspective worth considering:")
        .replace(/🔥|💡|🚀/g, "")
        .replace(/!\n/g, ".\n");
    }
    case "more-friendly": {
      return content
        .replace(
          /Here's what I/g,
          "Hey friends! 👋 Here's what I"
        )
        .replace(/\nWhat's/g, "\n💬 What's")
        .replace(/Follow me/g, "Let's connect! Follow me");
    }
    case "more-technical": {
      return content.replace(
        /\n\n/,
        "\n\nFrom a technical perspective, this involves understanding system design principles, performance optimization, and scalable architecture patterns.\n\n"
      );
    }
    case "add-emojis": {
      return content
        .replace(/^(Here)/m, "🚀 $1")
        .replace(/Result/g, "📊 Result")
        .replace(/(\d+)\./g, "✅ $1.")
        .replace(/Stop/g, "🛑 Stop")
        .replace(/Start/g, "🟢 Start");
    }
    case "remove-emojis": {
      return content.replace(
        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FE0F}\u{1F900}-\u{1F9FF}\u{200D}\u{20E3}\u{E0020}-\u{E007F}✅🛑🟢📊💡💬👋🔥🚀]/gu,
        ""
      );
    }
    default:
      return content;
  }
}
