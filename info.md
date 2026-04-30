# BookLevel - Curriculum Architecture Research

## Vision
"BookLevel" is an interactive learning companion that transforms 10 Manning tech/soft-skill books into gamified, cognitive-science-backed "leveling tracks." Think Duolingo meets BookTok meets Skillshare — a beautiful, motivating web experience where each book is a journey to "level up" your engineering and leadership skills.

## Target Audience
- Aspiring and mid-level software engineers looking to grow
- BookTok/social media learners who want structured paths from books they see online
- Self-directed learners who want cognitive-science-backed learning, not just reading
- Tech professionals preparing for leadership roles or specializing in Rust

## The 10 Books Organized into 4 Learning Paths

### Path 1: "Mindset & Mastery" (Think Smarter)
The cognitive foundation — learning HOW to learn and think as a programmer.
1. **The Programmer's Brain** by Felienne Hermans
   - Cognitive processes (STM, LTM, Working Memory)
   - Code comprehension strategies, chunking, flashcards
   - Difficulty: Intermediate | Time: 12-18 hours
   
2. **Design for the Mind** by Victor S. Yocco
   - 7 psychological principles of persuasive design
   - Behavioral psychology applied to UX/product design
   - Difficulty: Intermediate | Time: 12-16 hours

### Path 2: "Leadership & Career" (Lead Stronger)
The human skills — leading teams, managing your career, thinking strategically.
3. **Elastic Leadership** by Roy Osherove
   - Three team modes (Survival, Learning, Self-Organization)
   - Adaptive leadership styles, commitment language
   - Difficulty: Intermediate | Time: 15-20 hours

4. **Own Your Tech Career** by Don Jones
   - Personal branding, networking, community building
   - Professional effectiveness and career architecture
   - Difficulty: Intermediate | Time: 15-20 hours

5. **Think Like a CTO** by Alan Williamson
   - Technology strategy, team building, executive communication
   - Security, compliance, company growth
   - Difficulty: Advanced | Time: 20-25 hours

### Path 3: "Code Craft" (Build Better)
The engineering craft — writing better code, making better decisions.
6. **Skills of a Successful Software Engineer** by Fernando Doglio
   - Code quality, testing, refactoring, team skills
   - SOLID, KISS, DRY, YAGNI principles
   - Difficulty: Beginner | Time: 12-16 hours

7. **Software Mistakes and Tradeoffs** by Tomasz Lelek, Jon Skeet
   - Tradeoff analysis, system design decisions
   - Error handling, performance, API design
   - Difficulty: Intermediate | Time: 15-20 hours

### Path 4: "Rust Mastery" (Rust Deep-Dive)
The technical deep-dive — three complementary Rust books.
8. **Rust in Action** by Tim McNamara
   - Systems programming concepts, memory safety, ownership
   - Files, networking, processes, kernel programming
   - Difficulty: Intermediate | Time: 40-60 hours

9. **Rust Web Development** by Bastian Gruber
   - REST APIs, async Rust, database integration, deployment
   - Warp, Tokio, sqlx, authentication, testing
   - Difficulty: Intermediate | Time: 25-35 hours

10. **Multiplayer Game Development in Rust** by Stephan Dilly, Lyon Becker
    - Game client/server architecture, WebSocket networking
    - Client-side prediction, game loops, state management
    - Difficulty: Intermediate | Time: 25-35 hours

## Cognitive Science Integration (Learning Mechanics)

### Core Principles to Build Into the UI
1. **Spaced Repetition** — Review prompts at expanding intervals. "Flashcard" style quick reviews.
2. **Active Recall** — "Quiz yourself before revealing the answer" pattern throughout.
3. **Dual Coding** — Visual diagrams + verbal explanations side by side.
4. **Interleaving** — "Mix & Match" mode that pulls questions from different books.
5. **Chunking** — Bite-sized "Level Up" modules (5-10 minutes each).
6. **Elaboration** — "Connect to prior knowledge" prompts before each lesson.
7. **Concrete Examples** — Code snippets, real scenarios, case studies.
8. **Generation Effect** — Learners generate answers BEFORE seeing explanations.
9. **Desirable Difficulty** — Calibrated challenge with "Comfort Zone / Stretch Zone / Panic Zone" indicators.
10. **Progress & Gamification** — XP, skill trees, streaks, completion badges.

### Interactive Learning Features
- **"Daily Level Up"** — A daily 5-minute challenge mixing questions from your active tracks
- **"Skill Tree" visualization** — Unlock nodes as you progress through each book
- **"Insight Cards"** — Swipeable cards with key quotes/lessons from each book
- **"Reflection Journal"** — Text area for learners to write reflections (stored locally)
- **"Streak Counter"** — Track consecutive days of learning
- **"Mastery Meter"** — Progress visualization for each book/track
- **"Interleave Mode"** — Mixed questions from different books to strengthen connections
- **"Teach Back"** — "Explain this concept in your own words" exercise
- **"Connect the Dots"** — Cross-book insight: "How does this relate to [other book]?"

## Page Structure
- **Home/Landing** — Hero section, 4 learning paths showcased, "Start Your Journey" CTA, motivational social proof
- **Paths Overview** — All 4 paths with book cards, progress indicators, difficulty levels
- **Book Detail Page** (10 pages, one per book) — 
  - Hero with book cover visual
  - Chapter map / skill tree
  - Key insights with interactive cards
  - Reflection questions
  - Practice exercises
  - "Start This Track" CTA
- **Daily Challenge** — Mixed daily learning activity
- **Progress Dashboard** — Personal stats, streaks, XP, completed modules
- **About / How It Works** — Explanation of cognitive science principles used

## Design Direction Notes
- **Feel**: Premium, motivating, modern — like a high-end learning app
- **BookTok aesthetic**: Bold typography, visually striking, share-worthy moments
- **Color-coded paths**: Each of the 4 paths has a distinct but cohesive color
- **Dark/light mode**: Dark mode default (developer-friendly), light option
- **Animations**: Smooth, rewarding progress animations (level up, completion, streaks)
- **Typography**: Clean, readable — mono for code, sans for body
- **Visual metaphors**: "Leveling up", "skill trees", "unlocking", "paths/journeys"
