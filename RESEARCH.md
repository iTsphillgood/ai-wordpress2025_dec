# Research Notes: Google Labs & Jules for WordPress AI Experiments

## 1. "Jules" Context
"Jules" (jules.google) is an **Autonomous Coding Agent** by Google.
- **Capabilities**: Bug fixing, version bumping, writing tests, feature building, refactoring.
- **Integration**: It integrates with GitHub repositories and works asynchronously.
- **Implication for this Project**: The user is referencing "Jules" (me) as this specific agent persona. The user wants me to act with the autonomy and capability of the "Jules" product (autonomous coding, "getting out of the way", handling mundane tasks).
- **Action Item**: Adopt the "Jules" persona more formally in `AGENTS.md`. I am already acting as a coding agent. I should ensure `AGENTS.md` reflects this "autonomous collaborator" role.

## 2. Google Labs Code
The user referenced `google-labs-code`. This appears to be a mix of "Google Code Labs" (tutorials) and general Google Labs experimental repos.
- **Google Codelabs Tools (`googlecodelabs/tools`)**: This is a toolchain for authoring tutorials (`claat`).
    - *Relevance*: The content structure (Google Doc -> Markdown/HTML) is a powerful pattern for WordPress.
    - *Idea*: An "Experiment" that converts a Google Doc URL into a structured WordPress Post using AI to clean up formatting (similar to `claat` but AI-driven).
- **General Google Labs**: Often involves generative UI, multimodal inputs, and agents.

## 3. WordPress 6.9 & Future Alignment
The project targets WordPress 6.9 (Dec 2025).
- **Key Focus**: "Features as Plugins".
- **Goal**: Build reference implementations that *could* be core features.
- **Experimental Mode**: We enabled `AI_EXPERIMENTS_FORCE_ENABLED`. This is crucial for testing "Labs" style features without affecting production stability.

## 4. Proposed "Google Labs" Inspired Experiment
**Experiment Name**: `Content Structure Agent` (inspired by `claat` and Jules' "refactoring" capabilities).
- **Concept**: An AI agent that takes raw content (or a URL) and structures it into a "Learning Path" or "Tutorial" format, mimicking the Codelabs experience but inside WordPress.
- **Why**: "Learning by doing" (Codelabs motto) fits the "Authoring" context of WordPress.
- **Implementation**:
    - A new experiment `src/experiments/content-structure`.
    - PHP Ability: `ai/analyze-content-structure` (Mocked or real).
    - UI: A panel in the editor that suggests "Step-by-step" breakdown of long posts.

## 5. Website (`kihlstroms.se/v3`)
The user mentioned this site.
- **Suggestion**: Use the "Content Structure Agent" to organize the site's knowledge base or documentation.
- **Cowrite**: Ensure the user is listed.

## 6. Action Plan Update
1.  **Docs**: Update `AGENTS.md` to explicitly define "Jules" as the Autonomous Coding Agent persona.
2.  **Experiment**: Scaffold `src/experiments/content-structure` as a "Labs" feature.
3.  **Code**: Register the new experiment.

## 7. GitHub "Most Starred" Analysis
To make this project "liked" and popular (like top GitHub repos , , ), we must adopt:
- **Clear Identity:** A strong "Why" (The "Jules" Persona helps here).
- **Agent Integration:** Modern repos often use bots/agents for triage. We are building one *into* the product.
- **Engagement:** "Good First Issues" and clear .
- **Documentation:** Interactive docs (Playground) and high-quality guides.

## 8. Agent Memory in WordPress
To implement the "Database and Reminders" requested:
- **Option A: Custom Tables.** Fast, but complex setup.
- **Option B: WP Options.** Good for simple settings, bad for "100 daily tasks".
- **Option C: Custom Post Type ().**
    - **Pros:** Built-in UI support, metadata, easy querying, scalable.
    - **Decision:** We will use a CPT `ai_agent_task` (hidden) to store the Agent's "Daily Tasks" and "Reminders".

## 7. GitHub "Most Starred" Analysis
To make this project "liked" and popular (like top GitHub repos `freeCodeCamp`, `vscode`, `react`), we must adopt:
- **Clear Identity:** A strong "Why" (The "Jules" Persona helps here).
- **Agent Integration:** Modern repos often use bots/agents for triage. We are building one *into* the product.
- **Engagement:** "Good First Issues" and clear `CONTRIBUTING.md`.
- **Documentation:** Interactive docs (Playground) and high-quality guides.

## 8. Agent Memory in WordPress
To implement the "Database and Reminders" requested:
- **Option A: Custom Tables.** Fast, but complex setup.
- **Option B: WP Options.** Good for simple settings, bad for "100 daily tasks".
- **Option C: Custom Post Type (`ai_agent_task`).**
    - **Pros:** Built-in UI support, metadata, easy querying, scalable.
    - **Decision:** We will use a CPT `ai_agent_task` (hidden) to store the Agent's "Daily Tasks" and "Reminders".
