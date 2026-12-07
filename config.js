/* CLUTCH admin — Supabase config.
 *
 * A PARENT fills these in AFTER creating the new standalone Supabase
 * project (see ../supabase/PARENT-STEPS.md, step 4):
 *   1. Go to the new project's Settings -> API in the Supabase dashboard.
 *   2. Copy the Project URL and the "anon public" key.
 *   3. Paste them ONLY here (and in the public site's config).
 *
 * NEVER paste the service_role key here. Never put any key in chat,
 * email, or a commit message. The anon key is public by design, but it
 * still only goes in this file.
 *
 * Until these are filled in, the admin runs in LOCAL mode: it renders
 * the exported store data embedded in app.js (export 2026-12-06) and
 * saves new orders / money entries in this browser's localStorage.
 * When url + anonKey are set, app.js tries to read live products and
 * orders from the new Supabase project first and falls back to the
 * embedded export + localStorage if that read fails.
 */

window.CLUTCH_SUPABASE = {
  url: "",
  anonKey: ""
};
