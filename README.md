# Scope Spark Brief Builder

Build a professional AI-powered SaaS website called "ScopeCraft".



PURPOSE:

ScopeCraft converts vague client project requests into structured project briefs by identifying confirmed, unclear and missing requirements.



DESIGN:



- Premium, modern SaaS dashboard.

- Navy blue, white and teal colour palette.

- Clean typography and minimal design.

- Professional, attractive and responsive UI.

- Avoid unnecessary animations and clutter.



PAGES AND FEATURES:



1. LANDING PAGE



- ScopeCraft logo and navigation.

- Hero heading: "Turn Unclear Ideas Into Clear Project Scopes."

- Short description.

- Get Started button.

- Explain how ScopeCraft works.



2. ANALYSIS DASHBOARD



- Large text area where users paste client requirements.

- Analyse Request button.

- Display loading animation during analysis.



3. RESULTS DASHBOARD

   Divide the extracted requirements into three categories:



- Confirmed: explicitly mentioned requirements.

- Unclear: vague information needing clarification.

- Missing: information not provided.



4. CLIENT QUESTIONS

   Generate useful questions based on unclear and missing requirements.



5. PROJECT BRIEF

   Generate a structured project brief containing project overview, objectives, deliverables, requirements, timeline and unresolved questions.

   Allow users to edit the brief and download it as a PDF.



IMPORTANT:

Make all buttons functional. Use realistic sample data initially if AI integration is not available. Clearly separate demo data from actual AI-generated analysis. Structure the application so a Gemini API can be connected later.



Create a complete working frontend, not just a static landing page.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://scope-spark-brief-builder.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/742bd87e-e0ce-41a1-b0b6-b3eeb313e697).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
