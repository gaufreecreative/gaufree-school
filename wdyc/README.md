# Who Do You Control (WDYC), A GauFree Academy

Christa's members-only app for parents, educators, and women and mothers with ADHD. Built from the Off-Script template in this repo.

- Live: https://who-do-you-control.netlify.app (Netlify team "Gaufree Creative Apps", site id be10eff1-14c2-4fbf-bfb9-1975f025b433)
- Data: Supabase project "Gaufree Council" (Canada), its own tables `wdyc_*` (Off-Script keeps `school_*`)
- Edge function: `wdyc-hook` (source in `fn/`), translation and phone alerts
- Teacher: Christa. Members pick Parent, Educator and/or Woman or mother with ADHD at sign-up; topics can be tagged for those groups.
- Paywall on (`wdyc_settings.payments_on = true`): only Christa and up to 3 free testers (`free_limit`) get in until online payment is set up.
- Safety: no child data asked for; a reminder above every question; members agree to the "not medical advice" note when they apply; questions are private to Christa.

Deploy: `site/` as a static folder (no build step).
