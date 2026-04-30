# Plan: Curricularize 10 Tech Books into Interactive Learning Companion

## Vision
Transform 10 Manning tech/soft-skill books into a beautiful, interactive "BookTok-ready" learning companion website. Each book becomes a "leveling track" with bite-sized lessons, interactive exercises, progress tracking, and cognitive-science-backed learning mechanics. The site should feel like a premium educational game — motivating users to "level up" their engineering and leadership skills.

## Stage 1 — Content Extraction & Analysis (Parallel)
Extract core lessons, chapters, and key takeaways from all 10 ePub files. Build a structured curriculum dataset.
- Agent: Content Extractor (10 parallel sub-agents, one per book)
- Output: JSON/MD summary files per book with: book metadata, chapter breakdown, core lessons, key quotes, actionable takeaways, skill tags

## Stage 2 — Curriculum Architecture & Learning Design
Design the overall information architecture, learning paths, and cognitive-science integration.
- Agent: Learning Architect
- Output: curriculum schema, learning path design, gamification model, cognitive science principle mapping

## Stage 3 — Visual & UX Design
Design the complete visual system, interactions, and page designs for the main experience and all book subpages.
- Skill: `vibecoding-webapp-swarm` (design phase)
- Output: design.md, style system, animation specs

## Stage 4 — Core Website Build
Build the interactive React webapp with all book tracks, progress system, and learning interactions.
- Skill: `vibecoding-webapp-swarm` (build phase)
- Agents: Frontend Builders (swarm)
- Output: Full Next.js/React website deployed

## Stage 5 — Integration & Polish
Merge all content, finalize interactions, test the full experience, deploy.
- Output: Live deployed website

## Book Inventory (10 tracks)
1. **Design for the Mind** — Cognitive psychology for UX/product design
2. **Elastic Leadership** — Adaptive team leadership styles
3. **Multiplayer Game Development in Rust** — Rust game programming & networking
4. **Own Your Tech Career** — Career strategy & professional growth
5. **Rust in Action** — Systems programming with Rust
6. **Rust Web Development** — Web backend with Rust
7. **Skills of a Successful Software Engineer** — Core engineering competencies
8. **Software Mistakes and Tradeoffs** — Decision-making & system design
9. **The Programmer's Brain** — How to think like a programmer
10. **Think Like a CTO** — Technical leadership & strategy

## Learning Science Principles to Integrate
- **Spaced Repetition**: Review prompts at expanding intervals
- **Active Recall**: Quiz yourself before revealing answers
- **Dual Coding**: Visual + verbal explanations
- **Interleaving**: Mix topics from different books
- **Chunking**: Bite-sized modules (5-10 min each)
- **Elaboration**: Connect new ideas to prior knowledge
- **Concrete Examples**: Real code snippets, scenarios
- **Generation**: Students generate answers before seeing them
- **Desirable Difficulty**: Calibrated challenge
- **Progress Tracking**: XP, levels, streaks, skill trees

## Deployment Target
Static site deployed to public URL via `deploy_website`.
