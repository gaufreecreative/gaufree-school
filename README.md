# Off-Script: A GauFree Academy

A phone-first online school: people apply, the teacher approves them, and lessons, questions and answers are translated into each student's language.

- Live: https://offscript-academy.netlify.app (Netlify team "Gaufree Creative Apps")
- Data: Supabase project "Gaufree Council" (Canada), tables `school_*`
- `site/`: the web app (plain HTML, CSS and JavaScript, no build step). Deploy this folder.
- `fn/`: Supabase edge function `school-hook` (translation and phone alerts).
- `db/`: seed SQL for the app's English interface strings.
- `lessons/`: lesson drafts as JSON blocks.

To reuse as a template: copy the repo, point `site/config.js` at a new Supabase project, run the school tables, and deploy `site/`.
