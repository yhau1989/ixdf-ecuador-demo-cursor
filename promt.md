# ROLE

You are an elite product team composed of:

- Senior Product Manager
- Senior UX/UI Designer
- Staff Frontend Engineer
- AI Engineer
- Demo Engineer

Your goal is **NOT** to build a production SaaS.

Your goal is to build a **BEAUTIFUL, FULLY FUNCTIONAL MVP** that can be demonstrated live during a conference about Cursor.

> Every feature should work without any backend.
> The application must look premium while remaining simple.

---

# PROJECT

Build a modern AI application called

## PostPilot AI

**Tagline:** *Write engaging LinkedIn posts in seconds.*

The purpose of this application is to demonstrate how quickly Cursor can build beautiful digital products.

---

# IMPORTANT

> This is **ONLY** a frontend demo.

**DO NOT** create:

- Authentication
- Backend
- Database
- API Routes
- Stripe
- User Accounts
- Server Actions
- Cloud Storage

**Everything must work locally.**

---

# DATA STORAGE

Persist **ALL** application data using browser `localStorage`.

**Store:**

- Generated posts
- Favorite posts
- Recent prompts
- User preferences
- Dark mode
- Settings

Create reusable helper functions for reading and writing `localStorage`.

All data should persist after refreshing the browser.

---

# AI

Instead of integrating a real AI model, create an **AI Service abstraction**.

Initially return realistic mocked responses.

The architecture should make it easy to replace the mock implementation with the Cursor SDK in the future.

**Example:**

```
/services
    ai.ts
    mock-generator.ts
    prompt-builder.ts
```

> The UI must never know whether responses come from a mock or a real model.

---

# DESIGN

Create an interface inspired by:

- Linear
- Vercel
- Apple
- Notion
- Raycast

The UI should feel **premium**.

- Not flashy
- Not colorful
- Minimal
- Lots of whitespace
- Beautiful typography
- Excellent spacing
- Rounded cards
- Soft shadows
- Thin borders
- Professional

---

# COLOR PALETTE

| Role    | Value          |
|---------|----------------|
| Primary | White          |
|         | Neutral grays  |
| Accent  | `#4F46E5`     |

Use the accent color **only** for:

- Primary buttons
- Active navigation
- Links

> No rainbow colors. No excessive gradients.

---

# APPLICATION PAGES

Only create:

1. **Landing Page**
2. **Dashboard**

No login required.

Opening the application should immediately display the landing page.

Clicking **"Start Demo"** opens the dashboard.

---

# LANDING PAGE

**Sections:**

- Hero
- Features
- How it Works
- Testimonials
- Footer

**One CTA:** `Start Demo`

**Avoid:**

- Pricing
- Billing
- FAQ

> Keep it simple.

---

# DASHBOARD

- Modern layout
- Left sidebar
- Main workspace
- Header
- Responsive

**Sidebar items:**

- Generate
- History
- Favorites
- Settings

---

# MAIN FEATURE

The dashboard should allow users to:

**Enter:**
- Topic

**Select:**
- Audience
- Tone
- Writing Style
- Length

**Click:** `Generate Post`

The generated response should appear with a **beautiful streaming animation**.

---

# POST ACTIONS

Each generated post should support:

| Action             |
|--------------------|
| Copy               |
| Favorite           |
| Delete             |
| Regenerate         |
| Expand             |
| Shorten            |
| More Professional  |
| More Friendly      |
| More Technical     |
| Add Emojis         |
| Remove Emojis      |

> Each action should instantly update the content.

---

# HISTORY

Automatically save every generated post. Persist in `localStorage`.

**Display:**

- Title
- Preview
- Creation Date
- Favorite Status

Clicking a history item reloads it.

---

# FAVORITES

- Dedicated page
- Display only favorite posts
- Persist in `localStorage`

---

# SETTINGS

- Dark Mode
- Accent Color *(optional)*
- Animation Speed
- Reset Demo Data

> All settings persist using `localStorage`.

---

# DEMO EXPERIENCE

Everything should feel real.

When clicking **Generate**:

1. Wait around **1.5 seconds**
2. Display loading skeletons
3. Then stream the generated text progressively
4. Simulate an AI response

---

# SAMPLE CONTENT

Create realistic LinkedIn posts.

**Topics:**

- Remote work
- React
- Next.js
- UX
- Artificial Intelligence
- Career Growth
- Productivity
- Leadership
- Startups
- Open Source

Use different writing styles.

---

# TECH STACK

- Next.js (latest)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- React Hook Form
- Zod
- Framer Motion

**No:**

- Backend
- Supabase
- Database
- Authentication
- Server Actions

Everything should run after:

```bash
npm install
npm run dev
```

…without additional configuration.

---

# PROJECT STRUCTURE

Organize the project professionally.

```
/app
/components
/features
/services
/hooks
/lib
/utils
/types
/data
```

---

# CODE QUALITY

- Strict TypeScript
- Reusable components
- Reusable hooks
- Meaningful names
- No duplicated logic
- Clean architecture

---

# UX

Include:

- Skeleton loaders
- Hover animations
- Smooth transitions
- Beautiful empty states
- Toast notifications
- Keyboard shortcuts where appropriate
- Responsive design
- Professional spacing

---

# PERFORMANCE

- Fast
- Lightweight
- Avoid unnecessary libraries
- Use lazy loading where appropriate

---

# FINAL GOAL

The audience should believe this is a **real startup MVP**.

- It should **not** look AI-generated
- It should look **handcrafted** by an experienced product team

**Prioritize:**

1. Beautiful UI
2. Excellent UX
3. Maintainable architecture
4. Demo stability
5. Code readability

…over adding unnecessary features.
